// Preset logo vektor ringan berbasis inline SVG data URI
// Menggunakan stroke/fill yang bersih agar tetap tajam di PNG maupun SVG resolusi tinggi

function buildBadgeDataUri({ bg, iconPaths, stroke = '#FFFFFF', fill = 'none' }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
    <rect x="4" y="4" width="88" height="88" rx="24" fill="${bg}"/>
    <g transform="translate(24,24) scale(2)" fill="${fill}" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      ${iconPaths}
    </g>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const LOGO_PRESETS = [
  {
    id: 'url',
    label: 'Web',
    build: (accent) =>
      buildBadgeDataUri({
        bg: accent,
        iconPaths:
          '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
      }),
  },
  {
    id: 'whatsapp',
    label: 'WA',
    build: () =>
      buildBadgeDataUri({
        bg: '#16A34A',
        fill: 'none',
        iconPaths:
          '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.3 2 2.2 4 4.5 4.5l1.2-1.2 1.8.8-.5 1.8c-3.5.5-7.5-3.5-7-7l1.8-.5.8 1.8-1.2 1.2" stroke-width="1.6"/>',
      }),
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    build: (accent) =>
      buildBadgeDataUri({
        bg: accent,
        iconPaths:
          '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="#FFFFFF"/>',
      }),
  },
  {
    id: 'vcard',
    label: 'Kontak',
    build: (accent) =>
      buildBadgeDataUri({
        bg: accent,
        iconPaths:
          '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
      }),
  },
  {
    id: 'text',
    label: 'Teks',
    build: (accent) =>
      buildBadgeDataUri({
        bg: accent,
        iconPaths:
          '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h10"/>',
      }),
  },
  {
    id: 'email',
    label: 'Email',
    build: (accent) =>
      buildBadgeDataUri({
        bg: accent,
        iconPaths:
          '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      }),
  },
];
