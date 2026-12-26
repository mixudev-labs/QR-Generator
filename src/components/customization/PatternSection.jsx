import { Sparkles } from 'lucide-react';
import { CORNER_STYLES, DOT_PATTERNS } from '../../constants/qrDefaults';

function PatternPreviewIcon({ type }) {
  const fill = 'currentColor';
  if (type === 'dots') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        {[4, 12, 20].map((cx) =>
          [4, 12, 20].map((cy) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={cx === 12 && cy === 12 ? 2.8 : 2.3}
              fill={fill}
              opacity={cx === 20 && cy === 4 ? 0.35 : 1}
            />
          ))
        )}
      </svg>
    );
  }
  if (type === 'rounded') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="5.5" height="5.5" rx="2" fill={fill} />
        <rect x="9.25" y="2" width="5.5" height="5.5" rx="2" fill={fill} opacity="0.45" />
        <rect x="16.5" y="2" width="5.5" height="5.5" rx="2" fill={fill} />
        <rect x="2" y="9.25" width="5.5" height="5.5" rx="2" fill={fill} opacity="0.5" />
        <rect x="9.25" y="9.25" width="5.5" height="5.5" rx="2" fill={fill} />
        <rect x="16.5" y="9.25" width="5.5" height="5.5" rx="2" fill={fill} />
        <rect x="2" y="16.5" width="5.5" height="5.5" rx="2" fill={fill} />
        <rect x="9.25" y="16.5" width="5.5" height="5.5" rx="2" fill={fill} />
        <rect x="16.5" y="16.5" width="5.5" height="5.5" rx="2" fill={fill} opacity="0.45" />
      </svg>
    );
  }
  if (type === 'classy-rounded') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 5a3 3 0 0 1 3-3h4v7H2V5Z" fill={fill} />
        <rect x="11" y="2" width="4" height="4" rx="1" fill={fill} opacity="0.45" />
        <path d="M17 2h2a3 3 0 0 1 3 3v4h-5V2Z" fill={fill} />
        <rect x="2" y="11" width="5" height="4" rx="1.2" fill={fill} />
        <path d="M9 11h6v4a2 2 0 0 1-2 2H9v-6Z" fill={fill} />
        <path d="M17 11h5v8a3 3 0 0 1-3 3h-2v-11Z" fill={fill} opacity="0.7" />
        <path d="M2 17h5v5H5a3 3 0 0 1-3-3v-2Z" fill={fill} />
        <rect x="9" y="19" width="5" height="3" rx="1" fill={fill} />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="5.5" height="5.5" fill={fill} />
      <rect x="9.25" y="2" width="5.5" height="5.5" fill={fill} />
      <rect x="16.5" y="2" width="5.5" height="5.5" fill={fill} opacity="0.35" />
      <rect x="2" y="9.25" width="5.5" height="5.5" fill={fill} opacity="0.4" />
      <rect x="9.25" y="9.25" width="5.5" height="5.5" fill={fill} />
      <rect x="16.5" y="9.25" width="5.5" height="5.5" fill={fill} />
      <rect x="2" y="16.5" width="5.5" height="5.5" fill={fill} />
      <rect x="9.25" y="16.5" width="5.5" height="5.5" fill={fill} opacity="0.4" />
      <rect x="16.5" y="16.5" width="5.5" height="5.5" fill={fill} />
    </svg>
  );
}

export default function PatternSection({ styleConfig, onUpdate }) {
  return (
    <section className="editor-section" aria-label="Pola dan bentuk QR">
      <div className="section-header">
        <h3 className="section-heading">
          <Sparkles size={16} />
          Pola &amp; Sudut
        </h3>
        <span className="section-subtitle">Pilih gaya titik QR</span>
      </div>

      <div className="pattern-logo-grid" role="radiogroup" aria-label="Gaya pola titik">
        {DOT_PATTERNS.map((pat) => (
          <button
            key={pat.id}
            type="button"
            role="radio"
            aria-checked={styleConfig.dotType === pat.id}
            className={`style-option-btn ${styleConfig.dotType === pat.id ? 'is-active' : ''}`}
            onClick={() => onUpdate({ dotType: pat.id })}
          >
            <PatternPreviewIcon type={pat.id} />
            <span>{pat.label}</span>
          </button>
        ))}
      </div>

      <div className="corner-grid" role="radiogroup" aria-label="Gaya sudut mata QR">
        {CORNER_STYLES.map((corner) => (
          <button
            key={corner.id}
            type="button"
            role="radio"
            aria-checked={styleConfig.cornerSquareType === corner.id}
            className={`style-option-btn is-compact ${
              styleConfig.cornerSquareType === corner.id ? 'is-active' : ''
            }`}
            onClick={() =>
              onUpdate({
                cornerSquareType: corner.id,
                cornerDotType: corner.id === 'square' ? 'square' : 'dot',
              })
            }
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx={corner.radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
              />
              <rect
                x="8"
                y="8"
                width="8"
                height="8"
                rx={corner.id === 'square' ? 0 : 4}
                fill="currentColor"
              />
            </svg>
            <span>{corner.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
