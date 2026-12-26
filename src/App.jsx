import { useMemo, useRef, useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import TopBar from './components/TopBar';
import DestinationSelector from './components/DestinationSelector';
import DestinationForm from './components/DestinationForm';
import CustomizationPanel from './components/CustomizationPanel';
import PreviewPanel from './components/PreviewPanel';
import MobileActionBar from './components/MobileActionBar';
import MobileSettingsDrawer from './components/MobileSettingsDrawer';
import {
  DEFAULT_STYLE,
  EMPTY_FORM_TEMPLATES,
  INITIAL_FORM_DATA,
} from './constants/qrDefaults';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { buildDownloadFilename, buildQrPayload } from './utils/qrPayload';

function isStyleCustomized(styleConfig) {
  return JSON.stringify(styleConfig) !== JSON.stringify(DEFAULT_STYLE);
}

export default function App() {
  const { theme, toggleTheme, resetTheme, isDefaultTheme } = useTheme();
  const { toast, showToast } = useToast();

  const [activeType, setActiveType] = useState('url');
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [styleConfig, setStyleConfig] = useState(DEFAULT_STYLE);
  const [resolution, setResolution] = useState(1024);
  const [format, setFormat] = useState('png');
  const [isSettingsDrawerOpen, setIsSettingsDrawerOpen] = useState(false);

  const downloadTriggerRef = useRef(null);

  const payload = useMemo(() => buildQrPayload(activeType, formData), [activeType, formData]);
  const filename = useMemo(
    () => buildDownloadFilename(activeType, formData),
    [activeType, formData]
  );

  const hasCustomStyle = useMemo(() => isStyleCustomized(styleConfig), [styleConfig]);
  const canResetTheme = hasCustomStyle || !isDefaultTheme;

  const handleUpdateForm = (section, nextSectionData) => {
    setFormData((prev) => ({
      ...prev,
      [section]: nextSectionData,
    }));
  };

  const handleClearSection = (section) => {
    setFormData((prev) => ({
      ...prev,
      [section]: { ...EMPTY_FORM_TEMPLATES[section] },
    }));
    showToast('Formulir dikosongkan.');
  };

  const handleResetTheme = () => {
    resetTheme();
    setStyleConfig(DEFAULT_STYLE);
    showToast('Tema & gaya QR dikembalikan ke default.');
  };

  return (
    <div className="app-shell">
      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        onResetTheme={handleResetTheme}
        canReset={canResetTheme}
        onOpenMobileSettings={() => setIsSettingsDrawerOpen(true)}
      />

      <section className="hero">
        <h1>Pembuat QR Code untuk Bisnis Anda</h1>
        <p>
          Buat QR Code profesional dari URL, teks, Wi-Fi, kontak, WhatsApp, atau email. Atur
          warna ergonomis, tambahkan logo, dan unduh PNG/SVG secara instan.
        </p>
      </section>

      <main className="workspace-grid">
        <DestinationSelector activeType={activeType} onSelect={setActiveType} />

        <div className="panel-card editor-panel">
          <DestinationForm
            activeType={activeType}
            formData={formData}
            onUpdate={handleUpdateForm}
            onClear={handleClearSection}
          />

          {/* Di desktop pengaturan tampil langsung; di HP pindah ke Sidebar Drawer */}
          <div className="desktop-only-customization">
            <CustomizationPanel
              styleConfig={styleConfig}
              onChange={setStyleConfig}
              onResetAll={handleResetTheme}
              onToast={showToast}
            />
          </div>
        </div>

        <PreviewPanel
          payload={payload}
          styleConfig={styleConfig}
          resolution={resolution}
          onResolutionChange={setResolution}
          format={format}
          onFormatChange={setFormat}
          downloadTriggerRef={downloadTriggerRef}
          filename={filename}
          onToast={showToast}
        />
      </main>

      <footer className="app-footer">
        <span className="privacy-badge">
          <ShieldCheck size={14} style={{ color: 'var(--accent)' }} />
          100% Lokal di Browser · Tanpa Pelacakan
        </span>
        <span>Palet warna dirancang sesuai standar kontras &amp; kenyamanan mata WCAG.</span>
      </footer>

      <MobileActionBar
        format={format}
        isValid={payload.isValid}
        hasCustomStyle={hasCustomStyle}
        onOpenSettings={() => setIsSettingsDrawerOpen(true)}
        onDownload={() => downloadTriggerRef.current?.()}
      />

      <MobileSettingsDrawer
        isOpen={isSettingsDrawerOpen}
        onClose={() => setIsSettingsDrawerOpen(false)}
        styleConfig={styleConfig}
        onChange={setStyleConfig}
        onResetAll={handleResetTheme}
        onToast={showToast}
        canReset={canResetTheme}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
