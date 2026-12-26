import { Moon, QrCode, RotateCcw, SlidersHorizontal, Sun } from 'lucide-react';

export default function TopBar({
  theme,
  onToggleTheme,
  onResetTheme,
  canReset,
  onOpenMobileSettings,
}) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <QrCode size={19} strokeWidth={2.2} />
        </span>
        <span>QR Studio</span>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className={`icon-pill-btn ${canReset ? 'is-attention' : ''}`}
          onClick={onResetTheme}
          disabled={!canReset}
          aria-label="Reset tema ke default"
          title="Kembalikan tema tampilan dan gaya QR ke default"
        >
          <RotateCcw size={14} />
          <span className="pill-label">Reset Tema</span>
        </button>

        <button
          type="button"
          className="icon-pill-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === 'light' ? 'Aktifkan mode malam ergonomis' : 'Aktifkan mode terang lembut'
          }
          title={theme === 'light' ? 'Mode Malam Nyaman' : 'Mode Terang Lembut'}
        >
          {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          <span className="pill-label">{theme === 'light' ? 'Mode Malam' : 'Mode Terang'}</span>
        </button>

        <button
          type="button"
          className="icon-pill-btn mobile-only-settings-btn"
          onClick={onOpenMobileSettings}
          aria-label="Buka sidebar pengaturan QR"
          title="Atur pola, logo, dan warna QR"
        >
          <SlidersHorizontal size={15} />
          <span className="pill-label">Atur</span>
        </button>
      </div>
    </header>
  );
}
