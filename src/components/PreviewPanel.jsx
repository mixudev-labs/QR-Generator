import { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import {
  Check,
  Code2,
  Copy,
  Download,
  QrCode,
} from 'lucide-react';
import { EXPORT_FORMATS } from '../constants/qrDefaults';

function buildQrOptions({ data, size, styleConfig }) {
  const dotsColorOptions = styleConfig.useGradient
    ? {
        color: styleConfig.gradientStart,
        gradient: {
          type: 'linear',
          rotation: Math.PI / 4,
          colorStops: [
            { offset: 0, color: styleConfig.gradientStart },
            { offset: 1, color: styleConfig.gradientEnd },
          ],
        },
      }
    : {
        color: styleConfig.fgColor,
        gradient: undefined,
      };

  return {
    width: size,
    height: size,
    type: 'canvas',
    data: data || 'https://contoh-bisnis.id',
    margin: Math.round((styleConfig.margin / 300) * size),
    qrOptions: {
      errorCorrectionLevel: styleConfig.errorCorrection,
    },
    image: styleConfig.logoDataUrl || undefined,
    imageOptions: {
      hideBackgroundDots: styleConfig.hideBackgroundDots,
      imageSize: styleConfig.logoSize,
      margin: Math.max(4, Math.round(size * 0.014)),
      crossOrigin: 'anonymous',
    },
    dotsOptions: {
      type: styleConfig.dotType,
      ...dotsColorOptions,
    },
    cornersSquareOptions: {
      type: styleConfig.cornerSquareType,
      color: styleConfig.useGradient ? styleConfig.gradientStart : styleConfig.fgColor,
      gradient: undefined,
    },
    cornersDotOptions: {
      type: styleConfig.cornerDotType,
      color: styleConfig.useGradient ? styleConfig.gradientEnd : styleConfig.fgColor,
      gradient: undefined,
    },
    backgroundOptions: {
      color: styleConfig.transparentBg ? 'rgba(0,0,0,0)' : styleConfig.bgColor,
    },
  };
}

export default function PreviewPanel({
  payload,
  styleConfig,
  resolution,
  onResolutionChange,
  format,
  onFormatChange,
  downloadTriggerRef,
  filename,
  onToast,
}) {
  const mountRef = useRef(null);
  const [copiedImg, setCopiedImg] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [showPayload, setShowPayload] = useState(false);

  // Buat instance QRCodeStyling segar setiap ada perubahan agar tidak ada state lama
  // (seperti dotsOptions.gradient atau logo) yang menempel akibat deep-merge internal library.
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const instance = new QRCodeStyling(
      buildQrOptions({
        data: payload.data,
        size: 320,
        styleConfig,
      })
    );

    container.innerHTML = '';
    instance.append(container);

    return () => {
      container.innerHTML = '';
    };
  }, [payload.data, styleConfig]);

  const handleDownload = async () => {
    if (!payload.isValid) {
      onToast(payload.hint || 'Lengkapi data QR terlebih dahulu.');
      return;
    }
    try {
      const exportType = format === 'svg' ? 'svg' : 'canvas';
      const exportInstance = new QRCodeStyling({
        ...buildQrOptions({
          data: payload.data,
          size: resolution,
          styleConfig:
            format === 'jpeg' && styleConfig.transparentBg
              ? { ...styleConfig, transparentBg: false, bgColor: '#FFFFFF' }
              : styleConfig,
        }),
        type: exportType,
      });

      await exportInstance.download({
        name: filename,
        extension: format,
      });
      onToast(`QR Code berhasil diunduh (${format.toUpperCase()} · ${resolution}px).`);
    } catch {
      onToast('Gagal mengunduh QR Code. Coba lagi.');
    }
  };

  // Expose download action untuk tombol bar melayang di HP
  useEffect(() => {
    if (downloadTriggerRef) {
      downloadTriggerRef.current = handleDownload;
    }
  });

  const handleCopyImage = async () => {
    if (!payload.isValid) return;
    try {
      if (!navigator.clipboard || typeof window.ClipboardItem === 'undefined') {
        onToast('Browser Anda belum mendukung salin gambar langsung.');
        return;
      }
      const exportInstance = new QRCodeStyling({
        ...buildQrOptions({
          data: payload.data,
          size: Math.min(resolution, 1024),
          styleConfig,
        }),
        type: 'canvas',
      });
      const blob = await exportInstance.getRawData('png');
      if (!blob) throw new Error('Empty blob');
      await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
      setCopiedImg(true);
      onToast('Gambar QR disalin ke clipboard.');
      setTimeout(() => setCopiedImg(false), 1800);
    } catch {
      onToast('Tidak dapat menyalin gambar. Gunakan tombol Unduh PNG.');
    }
  };

  const handleCopyPayload = async () => {
    if (!payload.data) return;
    try {
      await navigator.clipboard.writeText(payload.data);
      setCopiedPayload(true);
      onToast('Teks data QR berhasil disalin.');
      setTimeout(() => setCopiedPayload(false), 1800);
    } catch {
      onToast('Gagal menyalin teks.');
    }
  };

  return (
    <aside className="panel-card preview-panel" id="qr-preview-section" aria-label="Pratinjau dan unduh QR Code">
      <h2 className="panel-title">Pratinjau QR Code</h2>

      <div className={`qr-stage ${styleConfig.transparentBg ? 'is-transparent' : ''}`}>
        <div
          ref={mountRef}
          className="qr-canvas-mount"
          aria-label="Hasil gambar QR Code"
        />
        {!payload.isValid && (
          <div className="qr-empty-state">
            <QrCode size={34} strokeWidth={1.6} />
            <strong>Menunggu Data</strong>
            <span>{payload.hint || 'Isi formulir di samping untuk menampilkan QR Code Anda.'}</span>
          </div>
        )}
      </div>

      <div className="preview-meta-row" title={payload.summary}>
        <span className="preview-meta-summary">{payload.summary}</span>
        <span className="ec-pill">ECC {styleConfig.errorCorrection}</span>
      </div>

      {/* Resolusi */}
      <div className="slider-field">
        <div className="slider-label-row">
          <label htmlFor="resolution-slider">Resolusi Unduhan</label>
          <span className="slider-value">
            {format === 'svg' ? 'Vektor (Tajam ∞)' : `${resolution} × ${resolution} px`}
          </span>
        </div>
        <input
          id="resolution-slider"
          type="range"
          className="range-input"
          min={256}
          max={2048}
          step={128}
          value={resolution}
          onChange={(e) => onResolutionChange(parseInt(e.target.value, 10))}
        />
        <div className="range-scale-labels">
          <span>Ringan (256)</span>
          <span>Standar (1024)</span>
          <span>Cetak (2048)</span>
        </div>
      </div>

      {/* Format */}
      <div className="format-grid" role="radiogroup" aria-label="Format file unduhan">
        {EXPORT_FORMATS.map((fmt) => (
          <button
            key={fmt.id}
            type="button"
            role="radio"
            aria-checked={format === fmt.id}
            className={`format-btn ${format === fmt.id ? 'is-active' : ''}`}
            onClick={() => onFormatChange(fmt.id)}
          >
            {fmt.label}
          </button>
        ))}
      </div>

      {/* Primary Download Button */}
      <button
        type="button"
        className="primary-btn"
        onClick={handleDownload}
        disabled={!payload.isValid}
      >
        <Download size={18} strokeWidth={2.3} />
        Unduh QR ({format.toUpperCase()})
      </button>

      {/* Secondary Quick Actions */}
      <div className="secondary-actions-row">
        <button
          type="button"
          className="secondary-btn"
          onClick={handleCopyImage}
          disabled={!payload.isValid}
        >
          {copiedImg ? <Check size={15} /> : <Copy size={15} />}
          {copiedImg ? 'Tersalin!' : 'Salin Gambar'}
        </button>
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setShowPayload((prev) => !prev)}
          disabled={!payload.data}
        >
          <Code2 size={15} />
          {showPayload ? 'Tutup Data' : 'Lihat Data'}
        </button>
      </div>

      {format === 'jpeg' && styleConfig.transparentBg && (
        <span className="helper-line">
          Format JPEG otomatis memakai latar putih karena tidak mendukung transparansi.
        </span>
      )}

      {showPayload && payload.data && (
        <div className="payload-box">
          <div className="payload-box-actions">
            <span>Isi Terkode</span>
            <button
              type="button"
              className="text-action-btn"
              style={{ padding: '2px 6px', fontSize: '0.72rem' }}
              onClick={handleCopyPayload}
            >
              {copiedPayload ? <Check size={12} /> : <Copy size={12} />}
              {copiedPayload ? 'Disalin' : 'Salin'}
            </button>
          </div>
          {payload.data}
        </div>
      )}
    </aside>
  );
}
