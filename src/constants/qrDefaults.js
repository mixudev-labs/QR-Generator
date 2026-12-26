import {
  FileText,
  Link2,
  Mail,
  MessageCircle,
  UserRound,
  Wifi,
} from 'lucide-react';

export const DESTINATIONS = [
  { id: 'url', label: 'URL', icon: Link2, description: 'Tautan website, katalog, atau menu' },
  { id: 'text', label: 'Teks', icon: FileText, description: 'Catatan, kode voucher, atau info singkat' },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi, description: 'Terhubung otomatis ke jaringan Wi-Fi' },
  { id: 'vcard', label: 'Kontak', icon: UserRound, description: 'Simpan kartu nama digital (vCard)' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, description: 'Langsung buka chat WhatsApp' },
  { id: 'email', label: 'Email', icon: Mail, description: 'Kirim email dengan subjek otomatis' },
];

export const FORM_HEADINGS = {
  url: 'Masukkan URL Website',
  text: 'Tulis Isi Teks',
  wifi: 'Detail Jaringan Wi-Fi',
  vcard: 'Informasi Kontak (vCard)',
  whatsapp: 'Nomor & Pesan WhatsApp',
  email: 'Detail Email Tujuan',
};

export const COUNTRY_CODES = [
  { code: '62', label: '+62 (ID)' },
  { code: '60', label: '+60 (MY)' },
  { code: '65', label: '+65 (SG)' },
  { code: '1', label: '+1 (US)' },
  { code: '44', label: '+44 (UK)' },
  { code: '61', label: '+61 (AU)' },
  { code: '81', label: '+81 (JP)' },
];

export const DOT_PATTERNS = [
  { id: 'square', label: 'Kotak' },
  { id: 'rounded', label: 'Bulat Halus' },
  { id: 'dots', label: 'Titik' },
  { id: 'classy-rounded', label: 'Klasik' },
];

export const CORNER_STYLES = [
  { id: 'square', label: 'Tegas', radius: 0 },
  { id: 'extra-rounded', label: 'Halus', radius: 7 },
  { id: 'dot', label: 'Lingkar', radius: 12 },
];

export const EXPORT_FORMATS = [
  { id: 'png', label: 'PNG' },
  { id: 'svg', label: 'SVG' },
  { id: 'jpeg', label: 'JPEG' },
];

export const ECC_LEVELS = [
  { id: 'L', label: 'L (7%)' },
  { id: 'M', label: 'M (15%)' },
  { id: 'Q', label: 'Q (25%)' },
  { id: 'H', label: 'H (30%)' },
];

export const INITIAL_FORM_DATA = {
  url: { link: 'https://contoh-bisnis.id' },
  text: { content: 'Terima kasih telah berkunjung! Kode promo: HEMAT15' },
  wifi: { ssid: 'Kopi-Senja-Guest', password: 'kopisenja2026', encryption: 'WPA', hidden: false },
  vcard: {
    firstName: 'Budi',
    lastName: 'Santoso',
    organization: 'Studio Kreatif Nusantara',
    title: 'Product Designer',
    phone: '+62 812 3456 7890',
    email: 'budi@nusantara.id',
    website: 'https://nusantara.id',
    address: 'Jakarta Selatan',
  },
  whatsapp: {
    countryCode: '62',
    phone: '081234567890',
    message: 'Halo, saya ingin bertanya tentang layanan Anda.',
  },
  email: {
    address: 'halo@contoh-bisnis.id',
    subject: 'Pertanyaan Layanan',
    body: 'Halo tim, saya mendapatkan kontak Anda melalui QR Code.',
  },
};

export const EMPTY_FORM_TEMPLATES = {
  url: { link: '' },
  text: { content: '' },
  wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
  vcard: {
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    phone: '',
    email: '',
    website: '',
    address: '',
  },
  whatsapp: { countryCode: '62', phone: '', message: '' },
  email: { address: '', subject: '', body: '' },
};

export const DEFAULT_THEME = 'light';

export const DEFAULT_STYLE = {
  dotType: 'rounded',
  cornerSquareType: 'extra-rounded',
  cornerDotType: 'dot',
  fgColor: '#141D1B',
  bgColor: '#FFFFFF',
  useGradient: false,
  gradientStart: '#064E3B',
  gradientEnd: '#0F766E',
  transparentBg: false,
  logoDataUrl: '',
  logoName: '',
  logoPresetId: null,
  logoSize: 0.28,
  hideBackgroundDots: true,
  errorCorrection: 'M',
  margin: 14,
};
