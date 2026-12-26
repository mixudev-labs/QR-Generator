import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { ECC_LEVELS } from '../../constants/qrDefaults';

export default function AdvancedSection({ styleConfig, onUpdate, onResetAll }) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <section className="editor-section">
      <button
        type="button"
        className="advanced-toggle"
        aria-expanded={showAdvanced}
        onClick={() => setShowAdvanced((prev) => !prev)}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <SlidersHorizontal size={15} />
          Pengaturan Lanjutan
        </span>
        {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {showAdvanced && (
        <div className="advanced-body">
          <div className="field">
            <span className="field-label">
              Tingkat Koreksi Error (ECC)
              <span className="optional">Semakin tinggi = lebih tahan goresan/logo</span>
            </span>
            <div className="segmented-group" role="radiogroup" aria-label="Tingkat koreksi error">
              {ECC_LEVELS.map((ec) => (
                <button
                  key={ec.id}
                  type="button"
                  role="radio"
                  aria-checked={styleConfig.errorCorrection === ec.id}
                  className={`segmented-btn ${
                    styleConfig.errorCorrection === ec.id ? 'is-active' : ''
                  }`}
                  onClick={() => onUpdate({ errorCorrection: ec.id })}
                >
                  {ec.label}
                </button>
              ))}
            </div>
          </div>

          <div className="slider-field">
            <div className="slider-label-row">
              <span>Margin Tepi (Quiet Zone)</span>
              <span className="slider-value">{styleConfig.margin} px</span>
            </div>
            <input
              type="range"
              className="range-input"
              min={0}
              max={40}
              step={2}
              value={styleConfig.margin}
              onChange={(e) => onUpdate({ margin: parseInt(e.target.value, 10) })}
            />
            <div className="range-scale-labels">
              <span>Rapat</span>
              <span>Disarankan 12–20 px</span>
              <span>Lebar</span>
            </div>
          </div>

          <div>
            <button type="button" className="secondary-btn" onClick={onResetAll}>
              <RotateCcw size={14} />
              Reset Tema &amp; Gaya Default
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
