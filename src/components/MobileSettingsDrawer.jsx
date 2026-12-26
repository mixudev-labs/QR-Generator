import { useEffect } from 'react';
import { Check, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import CustomizationPanel from './CustomizationPanel';

export default function MobileSettingsDrawer({
  isOpen,
  onClose,
  styleConfig,
  onChange,
  onResetAll,
  onToast,
  canReset,
}) {
  // Tutup dengan tombol Escape & kunci scroll halaman saat sidebar terbuka
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="drawer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Sidebar pengaturan tampilan QR"
      onClick={onClose}
    >
      <aside className="drawer-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title">
            <SlidersHorizontal size={17} />
            <span>Pengaturan QR</span>
          </div>

          <div className="drawer-header-actions">
            <button
              type="button"
              className="drawer-reset-btn"
              onClick={onResetAll}
              disabled={!canReset}
              title="Reset tema dan gaya ke default"
            >
              <RotateCcw size={13} />
              Reset
            </button>
            <button
              type="button"
              className="drawer-close-btn"
              onClick={onClose}
              aria-label="Tutup sidebar pengaturan"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <CustomizationPanel
            styleConfig={styleConfig}
            onChange={onChange}
            onResetAll={onResetAll}
            onToast={onToast}
            showTopDivider={false}
          />
        </div>

        <div className="drawer-footer">
          <button type="button" className="primary-btn" onClick={onClose}>
            <Check size={17} strokeWidth={2.4} />
            Selesai &amp; Lihat QR
          </button>
        </div>
      </aside>
    </div>
  );
}
