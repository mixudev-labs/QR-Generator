import { Download, SlidersHorizontal } from 'lucide-react';

export default function MobileActionBar({
  format,
  isValid,
  hasCustomStyle,
  onOpenSettings,
  onDownload,
}) {
  return (
    <nav className="mobile-sticky-bar" aria-label="Aksi cepat pengaturan dan unduh">
      <button
        type="button"
        className="mobile-bar-preview-btn"
        onClick={onOpenSettings}
      >
        <SlidersHorizontal size={17} />
        <span>Pengaturan</span>
        {hasCustomStyle && <span className="active-dot" aria-label="Gaya kustom aktif" />}
      </button>

      <button
        type="button"
        className="mobile-bar-download-btn"
        disabled={!isValid}
        onClick={onDownload}
      >
        <Download size={17} />
        Unduh {format.toUpperCase()}
      </button>
    </nav>
  );
}
