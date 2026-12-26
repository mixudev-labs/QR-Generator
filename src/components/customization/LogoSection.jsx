import { useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { LOGO_PRESETS } from '../../utils/logoPresets';

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];
const MAX_BYTES = 4 * 1024 * 1024;

export default function LogoSection({ styleConfig, onUpdate, onToast }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (file) => {
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      onToast('Gunakan file PNG, JPG, SVG, atau WebP.');
      return;
    }
    if (file.size > MAX_BYTES) {
      onToast('Ukuran logo maksimal 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onUpdate({
        logoDataUrl: String(reader.result),
        logoName: file.name,
        logoPresetId: null,
        errorCorrection: 'H',
      });
      onToast('Logo berhasil dipasang (Koreksi error otomatis ke H).');
    };
    reader.readAsDataURL(file);
  };

  const handlePresetLogo = (preset) => {
    if (styleConfig.logoPresetId === preset.id) {
      onUpdate({ logoDataUrl: '', logoName: '', logoPresetId: null });
      return;
    }
    const accent = styleConfig.useGradient ? styleConfig.gradientStart : styleConfig.fgColor;
    onUpdate({
      logoDataUrl: preset.build(accent),
      logoName: `Ikon ${preset.label}`,
      logoPresetId: preset.id,
      errorCorrection: 'H',
    });
  };

  return (
    <section className="editor-section" aria-label="Pengaturan logo tengah">
      <div className="section-header">
        <h3 className="section-heading">
          <ImagePlus size={16} />
          Logo di Tengah
        </h3>
        <span className="section-subtitle">Opsional · PNG, JPG, SVG</span>
      </div>

      {styleConfig.logoDataUrl ? (
        <div className="form-stack">
          <div className="logo-active-card">
            <img src={styleConfig.logoDataUrl} alt="Pratinjau logo" className="logo-thumb" />
            <div className="logo-meta">
              <strong>{styleConfig.logoName || 'Logo kustom'}</strong>
              <span>Koreksi error {styleConfig.errorCorrection} aktif agar tetap terbaca</span>
            </div>
            <button
              type="button"
              className="secondary-btn"
              style={{ padding: '0 10px', minHeight: 36 }}
              onClick={() => onUpdate({ logoDataUrl: '', logoName: '', logoPresetId: null })}
              aria-label="Hapus logo"
            >
              <Trash2 size={15} />
            </button>
          </div>

          <div className="form-grid-2" style={{ alignItems: 'center' }}>
            <div className="slider-field">
              <div className="slider-label-row">
                <span>Ukuran Logo</span>
                <span className="slider-value">{Math.round(styleConfig.logoSize * 100)}%</span>
              </div>
              <input
                type="range"
                className="range-input"
                min={0.18}
                max={0.42}
                step={0.02}
                value={styleConfig.logoSize}
                onChange={(e) => onUpdate({ logoSize: parseFloat(e.target.value) })}
              />
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={styleConfig.hideBackgroundDots}
                onChange={(e) => onUpdate({ hideBackgroundDots: e.target.checked })}
              />
              Beri ruang bersih di balik logo
            </label>
          </div>
        </div>
      ) : (
        <label
          className={`logo-dropzone ${isDragging ? 'is-dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFileUpload(e.dataTransfer.files?.[0]);
          }}
        >
          <input
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            onChange={(e) => {
              handleFileUpload(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <ImagePlus size={19} />
          <span>Klik atau seret logo ke sini (maks. 4 MB)</span>
        </label>
      )}

      <div className="logo-presets-row">
        <span className="logo-preset-label">Ikon cepat:</span>
        {LOGO_PRESETS.map((preset) => {
          const accent = styleConfig.useGradient ? styleConfig.gradientStart : styleConfig.fgColor;
          return (
            <button
              key={preset.id}
              type="button"
              className={`preset-chip ${styleConfig.logoPresetId === preset.id ? 'is-active' : ''}`}
              onClick={() => handlePresetLogo(preset)}
            >
              <img src={preset.build(accent)} alt="" aria-hidden="true" />
              {preset.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
