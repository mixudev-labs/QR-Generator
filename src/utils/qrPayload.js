// Helper escaping sesuai spesifikasi QR Wi-Fi
function escapeWifiValue(value = '') {
  return String(value).replace(/([\\;,:"])/g, '\\$1');
}

// Helper escaping vCard 3.0
function escapeVCard(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

// Normalisasi URL agar otomatis memiliki protokol https:// bila user hanya mengetik domain
export function normalizeUrl(rawUrl = '') {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)) return trimmed;
  if (/^mailto:/i.test(trimmed) || /^tel:/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

// Normalisasi nomor WhatsApp (mis. 0812-3456-7890 -> 6281234567890)
export function normalizeWhatsAppNumber(rawPhone = '', defaultCountryCode = '62') {
  let digits = String(rawPhone).replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    digits = defaultCountryCode + digits.slice(1);
  }
  return digits;
}

export function buildQrPayload(type, formData) {
  switch (type) {
    case 'url': {
      const normalized = normalizeUrl(formData.url?.link || '');
      return {
        data: normalized,
        isValid: Boolean(normalized && normalized !== 'https://'),
        summary: normalized || 'Belum ada tautan',
        hint: !normalized
          ? 'Masukkan alamat website seperti https://bisnisanda.id'
          : null,
      };
    }

    case 'text': {
      const content = (formData.text?.content || '').trim();
      return {
        data: content,
        isValid: Boolean(content),
        summary: content.length > 64 ? `${content.slice(0, 64)}…` : content || 'Belum ada teks',
        hint: !content ? 'Tulis teks, catatan, kode promo, atau pesan singkat.' : null,
      };
    }

    case 'wifi': {
      const { ssid = '', password = '', encryption = 'WPA', hidden = false } = formData.wifi || {};
      const cleanSsid = ssid.trim();
      if (!cleanSsid) {
        return {
          data: '',
          isValid: false,
          summary: 'Nama jaringan Wi-Fi belum diisi',
          hint: 'Masukkan nama jaringan (SSID) agar perangkat dapat terhubung otomatis.',
        };
      }
      const enc = encryption === 'nopass' ? 'nopass' : encryption;
      const parts = [
        `WIFI:T:${enc}`,
        `S:${escapeWifiValue(cleanSsid)}`,
        enc !== 'nopass' ? `P:${escapeWifiValue(password)}` : '',
        hidden ? 'H:true' : '',
      ].filter(Boolean);
      const data = `${parts.join(';')};;`;
      return {
        data,
        isValid: enc === 'nopass' || password.length > 0,
        summary: `Wi-Fi: ${cleanSsid} (${enc === 'nopass' ? 'Terbuka' : enc})`,
        hint:
          enc !== 'nopass' && password.length === 0
            ? 'Isi kata sandi Wi-Fi atau ubah keamanan ke "Tanpa Kata Sandi".'
            : null,
      };
    }

    case 'vcard': {
      const {
        firstName = '',
        lastName = '',
        organization = '',
        title = '',
        phone = '',
        email = '',
        website = '',
        address = '',
      } = formData.vcard || {};
      const fn = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');
      const hasAnyIdentity = Boolean(fn || organization.trim() || phone.trim() || email.trim());
      if (!hasAnyIdentity) {
        return {
          data: '',
          isValid: false,
          summary: 'Data kontak belum lengkap',
          hint: 'Isi setidaknya nama, nomor telepon, atau email kontak.',
        };
      }
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${escapeVCard(lastName.trim())};${escapeVCard(firstName.trim())};;;`,
        `FN:${escapeVCard(fn || organization.trim() || phone.trim())}`,
      ];
      if (organization.trim()) lines.push(`ORG:${escapeVCard(organization.trim())}`);
      if (title.trim()) lines.push(`TITLE:${escapeVCard(title.trim())}`);
      if (phone.trim()) lines.push(`TEL;TYPE=CELL,VOICE:${phone.trim()}`);
      if (email.trim()) lines.push(`EMAIL;TYPE=INTERNET:${email.trim()}`);
      if (website.trim()) lines.push(`URL:${normalizeUrl(website.trim())}`);
      if (address.trim()) lines.push(`ADR;TYPE=WORK:;;${escapeVCard(address.trim())};;;;`);
      lines.push('END:VCARD');

      return {
        data: lines.join('\r\n'),
        isValid: true,
        summary: fn || organization.trim() || phone.trim(),
        hint: null,
      };
    }

    case 'whatsapp': {
      const { phone = '', message = '', countryCode = '62' } = formData.whatsapp || {};
      const digits = normalizeWhatsAppNumber(phone, countryCode);
      if (!digits || digits.length < 7) {
        return {
          data: '',
          isValid: false,
          summary: 'Nomor WhatsApp belum valid',
          hint: 'Masukkan nomor WhatsApp aktif (contoh: 081234567890 atau 81234567890).',
        };
      }
      const encodedMsg = message.trim() ? `?text=${encodeURIComponent(message.trim())}` : '';
      const data = `https://wa.me/${digits}${encodedMsg}`;
      return {
        data,
        isValid: true,
        summary: `WhatsApp +${digits}`,
        hint: null,
      };
    }

    case 'email': {
      const { address = '', subject = '', body = '' } = formData.email || {};
      const cleanEmail = address.trim();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return {
          data: '',
          isValid: false,
          summary: 'Alamat email belum valid',
          hint: 'Masukkan alamat email tujuan yang valid, misalnya halo@bisnisanda.id.',
        };
      }
      const query = new URLSearchParams();
      if (subject.trim()) query.set('subject', subject.trim());
      if (body.trim()) query.set('body', body.trim());
      const qs = query.toString().replace(/\+/g, '%20');
      const data = `mailto:${cleanEmail}${qs ? `?${qs}` : ''}`;
      return {
        data,
        isValid: true,
        summary: `Email ke ${cleanEmail}`,
        hint: null,
      };
    }

    default:
      return { data: '', isValid: false, summary: '', hint: null };
  }
}

export function buildDownloadFilename(type, formData) {
  const slugify = (str) =>
    String(str)
      .toLowerCase()
      .replace(/https?:\/\//g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);

  switch (type) {
    case 'url':
      return `qr-url-${slugify(formData.url?.link || 'website') || 'tautan'}`;
    case 'wifi':
      return `qr-wifi-${slugify(formData.wifi?.ssid || 'jaringan') || 'jaringan'}`;
    case 'vcard': {
      const full = `${formData.vcard?.firstName || ''} ${formData.vcard?.lastName || ''}`.trim();
      return `qr-kontak-${slugify(full || formData.vcard?.organization || 'kartu-nama')}`;
    }
    case 'whatsapp':
      return `qr-wa-${normalizeWhatsAppNumber(formData.whatsapp?.phone || '', formData.whatsapp?.countryCode || '62') || 'chat'}`;
    case 'email':
      return `qr-email-${slugify(formData.email?.address?.split('@')[0] || 'pesan')}`;
    case 'text':
    default:
      return `qr-teks-${slugify((formData.text?.content || '').slice(0, 24) || 'pesan')}`;
  }
}
