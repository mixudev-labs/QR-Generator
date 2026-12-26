import PatternSection from './customization/PatternSection';
import LogoSection from './customization/LogoSection';
import ColorSection from './customization/ColorSection';
import AdvancedSection from './customization/AdvancedSection';

export default function CustomizationPanel({
  styleConfig,
  onChange,
  onResetAll,
  onToast,
  showTopDivider = true,
}) {
  const handleUpdate = (patch) => onChange({ ...styleConfig, ...patch });

  return (
    <div className="customization-stack">
      {showTopDivider && <hr className="section-divider" />}
      <PatternSection styleConfig={styleConfig} onUpdate={handleUpdate} />
      <hr className="section-divider" />
      <LogoSection styleConfig={styleConfig} onUpdate={handleUpdate} onToast={onToast} />
      <hr className="section-divider" />
      <ColorSection styleConfig={styleConfig} onUpdate={handleUpdate} />
      <hr className="section-divider" />
      <AdvancedSection
        styleConfig={styleConfig}
        onUpdate={handleUpdate}
        onResetAll={onResetAll}
      />
    </div>
  );
}
