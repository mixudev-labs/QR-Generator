// Palet warna QR Code yang dikurasi berdasarkan prinsip ergonomi visual:
// - Tidak memakai warna neon yang menyilaukan
// - Kontras tinggi terhadap latar putih (> 7:1) agar pemindai kamera HP cepat membaca
// - Mewakili psikologi warna profesional & ramah mata

export const ERGONOMIC_QR_PALETTES = [
  {
    id: 'charcoal',
    name: 'Hitam Arang',
    description: 'Kontras tertinggi & aman di segala kondisi cahaya',
    fg: '#141D1B',
    bg: '#FFFFFF',
  },
  {
    id: 'emerald',
    name: 'Zamrud Tenang',
    description: 'Panjang gelombang ramah mata, cocok untuk bisnis modern',
    fg: '#065F46',
    bg: '#FFFFFF',
  },
  {
    id: 'ocean',
    name: 'Biru Samudra',
    description: 'Tegas, profesional, dan memberi rasa percaya',
    fg: '#1E3A8A',
    bg: '#FFFFFF',
  },
  {
    id: 'indigo',
    name: 'Nila Dalam',
    description: 'Elegan untuk teknologi, portofolio, dan produk digital',
    fg: '#3730A3',
    bg: '#FFFFFF',
  },
  {
    id: 'crimson',
    name: 'Marun Hangat',
    description: 'Mencolok secara berkelas tanpa membuat mata lelah',
    fg: '#9F1239',
    bg: '#FFFFFF',
  },
  {
    id: 'terracotta',
    name: 'Tembaga Gelap',
    description: 'Hangat dan ramah untuk kuliner, kafe, & UMKM',
    fg: '#9A3412',
    bg: '#FFFFFF',
  },
  {
    id: 'plum',
    name: 'Plum Elegan',
    description: 'Mewah dan lembut untuk brand kecantikan & kreatif',
    fg: '#581C87',
    bg: '#FFFFFF',
  },
  {
    id: 'slate',
    name: 'Grafit Minimal',
    description: 'Netral modern, sangat rapi untuk cetak kartu nama',
    fg: '#334155',
    bg: '#FFFFFF',
  },
];

export const ERGONOMIC_GRADIENTS = [
  {
    id: 'botanical',
    name: 'Botani',
    start: '#064E3B',
    end: '#0F766E',
  },
  {
    id: 'deep-sea',
    name: 'Samudra',
    start: '#1E3A8A',
    end: '#115E59',
  },
  {
    id: 'twilight',
    name: 'Senja Nila',
    start: '#312E81',
    end: '#6B21A8',
  },
  {
    id: 'espresso',
    name: 'Kopi Hangat',
    start: '#431407',
    end: '#9A3412',
  },
];

export const BG_SWATCHES = [
  { name: 'Putih Bersih', hex: '#FFFFFF' },
  { name: 'Gading Lembut', hex: '#FAFAF7' },
  { name: 'Mint Kabut', hex: '#F1F7F4' },
  { name: 'Langit Pucat', hex: '#F2F6FA' },
];

export function sanitizeHex(input, fallback = '#141D1B') {
  if (!input) return fallback;
  let clean = String(input).trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    clean = clean
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `#${clean.toUpperCase()}`;
  }
  return fallback;
}

function hexToRgb(hex) {
  const safe = sanitizeHex(hex, '#000000').slice(1);
  const num = parseInt(safe, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r, g, b].map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function getContrastRatio(hexA, hexB) {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function evaluateQrScannability({ fg, bg, useGradient, gradientEnd, transparentBg }) {
  const effectiveBg = transparentBg ? '#FFFFFF' : bg;
  const fgLum = relativeLuminance(fg);
  const bgLum = relativeLuminance(effectiveBg);
  const isInverted = fgLum > bgLum;

  const ratioPrimary = getContrastRatio(fg, effectiveBg);
  const ratioEnd = useGradient ? getContrastRatio(gradientEnd || fg, effectiveBg) : ratioPrimary;
  const worstRatio = Math.min(ratioPrimary, ratioEnd);

  if (transparentBg && worstRatio >= 4.5) {
    return {
      level: 'good',
      ratio: worstRatio,
      label: 'Siap Dipindai (Transparan)',
      detail: 'Pastikan ditempatkan di latar yang terang agar kontras tetap tinggi.',
      isInverted,
    };
  }

  if (isInverted && worstRatio >= 4.5) {
    return {
      level: 'warn',
      ratio: worstRatio,
      label: 'Warna Terbalik',
      detail: 'Sebagian pemindai lama lebih cepat membaca pola gelap di atas latar terang.',
      isInverted,
    };
  }

  if (worstRatio >= 7) {
    return {
      level: 'optimal',
      ratio: worstRatio,
      label: 'Sangat Mudah Dipindai',
      detail: 'Kontras optimal (WCAG AAA). Cepat terbaca kamera ponsel & aman dicetak.',
      isInverted,
    };
  }

  if (worstRatio >= 4.5) {
    return {
      level: 'good',
      ratio: worstRatio,
      label: 'Aman Dipindai',
      detail: 'Kontras memadai untuk pemindaian layar maupun cetak standar.',
      isInverted,
    };
  }

  if (worstRatio >= 3) {
    return {
      level: 'warn',
      ratio: worstRatio,
      label: 'Kontras Cukup Rendah',
      detail: 'Mungkin agak lambat terbaca di cahaya redup. Gelapkan warna pola.',
      isInverted,
    };
  }

  return {
    level: 'danger',
    ratio: worstRatio,
    label: 'Sulit Dipindai',
    detail: 'Kontras terlalu rendah! Pilih warna pola yang jauh lebih gelap dari latar.',
    isInverted,
  };
}
