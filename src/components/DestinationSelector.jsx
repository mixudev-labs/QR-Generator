import { ShieldCheck } from 'lucide-react';
import { DESTINATIONS } from '../constants/qrDefaults';

export default function DestinationSelector({ activeType, onSelect }) {
  return (
    <aside className="panel-card dest-panel" aria-label="Pilih tipe QR Code">
      <h2 className="panel-title">Pilih Tujuan</h2>
      <div className="dest-grid" role="tablist" aria-orientation="vertical">
        {DESTINATIONS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeType;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`dest-tile ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelect(item.id)}
              title={item.description}
            >
              <span className="dest-tile-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2} />
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="dest-tip">
        <ShieldCheck size={16} />
        <span>
          Semua QR dibuat langsung di perangkat Anda. Data tidak dikirim ke server mana pun.
        </span>
      </div>
    </aside>
  );
}
