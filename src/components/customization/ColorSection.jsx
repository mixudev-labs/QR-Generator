import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  Palette,
  ShieldAlert,
} from 'lucide-react';
import {
  BG_SWATCHES,
  ERGONOMIC_GRADIENTS,
  ERGONOMIC_QR_PALETTES,
  evaluateQrScannability,
  sanitizeHex,
} from '../../utils/colorErgonomics';
import { LOGO_PRESETS } from '../../utils/logoPresets';

export default function ColorSection({ styleConfig, onUpdate }) {
  // Draft hanya terisi saat pengguna sedang mengetik kode HEX manual
  const [fgDraft, setFgDraft] = useState(null);
  const [bgDraft, setBgDraft] = useState(null);

  const displayedFg = fgDraft ?? styleConfig.fgColor;
  const displayedBg = bgDraft ?? styleConfig.bgColor;

  const scannability = evaluateQrScannability({
    fg: styleConfig.fgColor,
    bg: styleConfig.bgColor,
    useGradient: styleConfig.useGradient,
    gradientEnd: styleConfig.gradientEnd,
    transparentBg: styleConfig.transparentBg,
  });

  const buildPresetLogoPatch = (accent) => {
    if (!styleConfig.logoPresetId) return {};
    const preset = LOGO_PRESETS.find((p) => p.id === styleConfig.logoPresetId);
    return preset ? { logoDataUrl: preset.build(accent) } : {};
  };

  const handleSelectPalette = (palette) => {
    setFgDraft(null);
    setBgDraft(null);
    onUpdate({
      fgColor: palette.fg,
      bgColor: palette.bg,
      useGradient: false,
      transparentBg: false,
      ...buildPresetLogoPatch(palette.fg),
    });
  };

  const handleSelectGradient = (grad) => {
    setFgDraft(null);
    onUpdate({
      useGradient: true,
      gradientStart: grad.start,
      gradientEnd: grad.end,
      fgColor: grad.start,
      transparentBg: false,
      ...buildPresetLogoPatch(grad.start),
    });
  };

  const handleSwapColors = () => {
    setFgDraft(null);
    setBgDraft(null);
    onUpdate({
      fgColor: styleConfig.bgColor,
      bgColor: styleConfig.fgColor,
      useGradient: false,
      transparentBg: false,
    });
  };

  const applyFgHex = (raw) => {
    setFgDraft(raw);
    if (/^#?[0-9a-fA-F]{6}$/.test(raw.trim())) {
      const hex = sanitizeHex(raw, styleConfig.fgColor);
      setFgDraft(null);
      onUpdate({
        fgColor: hex,
        useGradient: false,
        gradientStart: hex,
        ...buildPresetLogoPatch(hex),
      });
    }
  };

  const applyBgHex = (raw) => {
    setBgDraft(raw);
    if (/^#?[0-9a-fA-F]{6}$/.test(raw.trim())) {
      const hex = sanitizeHex(raw, styleConfig.bgColor);
      setBgDraft(null);
      onUpdate({ bgColor: hex, transparentBg: false });
    }
  };

  return (
    <section className="editor-section" aria-label="Pengaturan warna ergonomis">
      <div className="section-header">
        <h3 className="section-heading">
          <Palette size={16} />
          Palet Warna Ergonomis
        </h3>
        <button
          type="button"
          className="text-action-btn"
          onClick={handleSwapColors}
          title="Tukar warna pola dan latar"
        >
          <ArrowLeftRight size={13} />
          Tukar
        </button>
      </div>

      <div className="color-swatch-grid" role="radiogroup" aria-label="Palet warna pilihan">
        {ERGONOMIC_QR_PALETTES.map((pal) => {
          const isSelected =
            !styleConfig.useGradient &&
            styleConfig.fgColor.toUpperCase() === pal.fg.toUpperCase();
          return (
            <button
              key={pal.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`color-swatch-btn ${isSelected ? 'is-active' : ''}`}
              onClick={() => handleSelectPalette(pal)}
              title={`${pal.name} — ${pal.description}`}
            >
              <span className="color-dot" style={{ backgroundColor: pal.fg }} />
              <span className="color-dot-name">{pal.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      <div className="gradient-grid" aria-label="Pilihan gradasi ergonomis">
        {ERGONOMIC_GRADIENTS.map((grad) => {
          const isActive =
            styleConfig.useGradient &&
            styleConfig.gradientStart === grad.start &&
            styleConfig.gradientEnd === grad.end;
          return (
            <button
              key={grad.id}
              type="button"
              className={`gradient-chip ${isActive ? 'is-active' : ''}`}
              onClick={() => handleSelectGradient(grad)}
            >
              <span
                className="gradient-preview-dot"
                style={{ background: `linear-gradient(135deg, ${grad.start}, ${grad.end})` }}
              />
              <span>{grad.name}</span>
            </button>
          );
        })}
      </div>

      <div className="custom-colors-row">
        <div className="field">
          <label className="field-label" htmlFor="color-fg-hex">
            Warna Pola {styleConfig.useGradient ? '(Gradasi aktif)' : ''}
          </label>
          <div className="color-picker-box">
            <input
              type="color"
              aria-label="Pilih warna pola"
              className="native-color-input"
              value={sanitizeHex(styleConfig.fgColor)}
              onChange={(e) => {
                const val = e.target.value.toUpperCase();
                setFgDraft(null);
                onUpdate({
                  fgColor: val,
                  useGradient: false,
                  gradientStart: val,
                  ...buildPresetLogoPatch(val),
                });
              }}
            />
            <input
              id="color-fg-hex"
              type="text"
              className="hex-input"
              maxLength={7}
              value={displayedFg}
              onChange={(e) => applyFgHex(e.target.value)}
              onBlur={() => setFgDraft(null)}
            />
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="color-bg-hex">
            Warna Latar
          </label>
          <div className="color-picker-box">
            <input
              type="color"
              aria-label="Pilih warna latar"
              className="native-color-input"
              value={sanitizeHex(styleConfig.bgColor, '#FFFFFF')}
              disabled={styleConfig.transparentBg}
              onChange={(e) => {
                const val = e.target.value.toUpperCase();
                setBgDraft(null);
                onUpdate({ bgColor: val, transparentBg: false });
              }}
            />
            <input
              id="color-bg-hex"
              type="text"
              className="hex-input"
              maxLength={7}
              disabled={styleConfig.transparentBg}
              value={styleConfig.transparentBg ? 'TRANSPARAN' : displayedBg}
              onChange={(e) => applyBgHex(e.target.value)}
              onBlur={() => setBgDraft(null)}
            />
          </div>
        </div>
      </div>

      <div className="bg-quick-row">
        <span className="logo-preset-label">Latar cepat:</span>
        {BG_SWATCHES.map((sw) => (
          <button
            key={sw.hex}
            type="button"
            className={`mini-bg-chip ${
              !styleConfig.transparentBg &&
              styleConfig.bgColor.toUpperCase() === sw.hex.toUpperCase()
                ? 'is-active'
                : ''
            }`}
            onClick={() => onUpdate({ bgColor: sw.hex, transparentBg: false })}
          >
            <span className="mini-bg-circle" style={{ backgroundColor: sw.hex }} />
            {sw.name.split(' ')[0]}
          </button>
        ))}
        <button
          type="button"
          className={`mini-bg-chip ${styleConfig.transparentBg ? 'is-active' : ''}`}
          onClick={() => onUpdate({ transparentBg: !styleConfig.transparentBg })}
        >
          Transparan
        </button>
      </div>

      <div
        className={`scannability-meter ${
          scannability.level === 'warn'
            ? 'level-warn'
            : scannability.level === 'danger'
            ? 'level-danger'
            : ''
        }`}
        role="status"
        aria-live="polite"
      >
        {scannability.level === 'danger' ? (
          <ShieldAlert size={18} />
        ) : scannability.level === 'warn' ? (
          <AlertTriangle size={18} />
        ) : (
          <CheckCircle2 size={18} />
        )}
        <div>
          <div className="scannability-header">
            <span>{scannability.label}</span>
            <span className="ratio-badge">{scannability.ratio.toFixed(1)}:1</span>
          </div>
          <div>{scannability.detail}</div>
        </div>
      </div>
    </section>
  );
}
