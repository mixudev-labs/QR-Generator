import { useState } from 'react';
import {
  Eye,
  EyeOff,
  Globe,
  Mail,
  MessageCircle,
  RotateCcw,
  UserRound,
  Wifi,
} from 'lucide-react';
import { COUNTRY_CODES, FORM_HEADINGS } from '../constants/qrDefaults';
import { normalizeWhatsAppNumber } from '../utils/qrPayload';

export default function DestinationForm({ activeType, formData, onUpdate, onClear }) {
  const [showWifiPass, setShowWifiPass] = useState(false);

  const updateField = (section, field, value) => {
    onUpdate(section, {
      ...formData[section],
      [field]: value,
    });
  };

  const waNormalized = normalizeWhatsAppNumber(
    formData.whatsapp?.phone || '',
    formData.whatsapp?.countryCode || '62'
  );

  return (
    <section className="editor-section" aria-label="Formulir konten QR Code">
      <div className="panel-title-row">
        <h2 className="panel-title">{FORM_HEADINGS[activeType]}</h2>
        <button
          type="button"
          className="text-action-btn"
          onClick={() => onClear(activeType)}
          title="Kosongkan isian ini"
        >
          <RotateCcw size={13} />
          Bersihkan
        </button>
      </div>

      {activeType === 'url' && (
        <div className="form-stack">
          <div className="field">
            <label className="field-label" htmlFor="input-url">
              Alamat tautan
            </label>
            <div className="input-wrap">
              <span className="input-prefix-icon">
                <Globe size={17} />
              </span>
              <input
                id="input-url"
                type="url"
                inputMode="url"
                className="text-input has-prefix is-primary-url"
                placeholder="https://contoh-bisnis.id"
                value={formData.url.link}
                onChange={(e) => updateField('url', 'link', e.target.value)}
              />
            </div>
            <span className="helper-line">
              Otomatis menambahkan <code>https://</code> jika Anda mengetik domain saja (mis.{' '}
              <code>tokosaya.id</code>).
            </span>
          </div>
        </div>
      )}

      {activeType === 'text' && (
        <div className="form-stack">
          <div className="field">
            <label className="field-label" htmlFor="input-text">
              Isi pesan / catatan
              <span className="optional">{formData.text.content.length} / 600 karakter</span>
            </label>
            <textarea
              id="input-text"
              className="text-area"
              maxLength={600}
              placeholder="Contoh: Terima kasih sudah berkunjung! Kode diskon 15%: HEMAT15"
              value={formData.text.content}
              onChange={(e) => updateField('text', 'content', e.target.value)}
            />
            <span className="helper-line">
              Teks yang lebih singkat menghasilkan pola QR yang lebih besar &amp; lebih mudah
              dipindai.
            </span>
          </div>
        </div>
      )}

      {activeType === 'wifi' && (
        <div className="form-stack">
          <div className="field">
            <label className="field-label" htmlFor="input-wifi-ssid">
              Nama Jaringan (SSID)
            </label>
            <div className="input-wrap">
              <span className="input-prefix-icon">
                <Wifi size={17} />
              </span>
              <input
                id="input-wifi-ssid"
                type="text"
                className="text-input has-prefix"
                placeholder="Contoh: Kopi-Senja-Guest"
                value={formData.wifi.ssid}
                onChange={(e) => updateField('wifi', 'ssid', e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <span className="field-label">Keamanan Jaringan</span>
            <div className="segmented-group" role="radiogroup" aria-label="Tipe enkripsi Wi-Fi">
              {[
                { value: 'WPA', label: 'WPA / WPA2 / WPA3' },
                { value: 'WEP', label: 'WEP' },
                { value: 'nopass', label: 'Tanpa Sandi' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={formData.wifi.encryption === opt.value}
                  className={`segmented-btn ${
                    formData.wifi.encryption === opt.value ? 'is-active' : ''
                  }`}
                  onClick={() => updateField('wifi', 'encryption', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {formData.wifi.encryption !== 'nopass' && (
            <div className="field">
              <label className="field-label" htmlFor="input-wifi-pass">
                Kata Sandi Wi-Fi
              </label>
              <div className="input-wrap">
                <input
                  id="input-wifi-pass"
                  type={showWifiPass ? 'text' : 'password'}
                  className="text-input has-suffix"
                  placeholder="Masukkan kata sandi jaringan"
                  value={formData.wifi.password}
                  onChange={(e) => updateField('wifi', 'password', e.target.value)}
                />
                <button
                  type="button"
                  className="input-suffix-btn"
                  onClick={() => setShowWifiPass((prev) => !prev)}
                  aria-label={showWifiPass ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                >
                  {showWifiPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
          )}

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={formData.wifi.hidden}
              onChange={(e) => updateField('wifi', 'hidden', e.target.checked)}
            />
            Jaringan tersembunyi (Hidden SSID)
          </label>
        </div>
      )}

      {activeType === 'vcard' && (
        <div className="form-stack">
          <div className="form-grid-2">
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-first">
                Nama Depan
              </label>
              <div className="input-wrap">
                <span className="input-prefix-icon">
                  <UserRound size={16} />
                </span>
                <input
                  id="input-vcard-first"
                  type="text"
                  className="text-input has-prefix"
                  placeholder="Budi"
                  value={formData.vcard.firstName}
                  onChange={(e) => updateField('vcard', 'firstName', e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-last">
                Nama Belakang <span className="optional">Opsional</span>
              </label>
              <input
                id="input-vcard-last"
                type="text"
                className="text-input"
                placeholder="Santoso"
                value={formData.vcard.lastName}
                onChange={(e) => updateField('vcard', 'lastName', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-phone">
                Nomor Telepon
              </label>
              <input
                id="input-vcard-phone"
                type="tel"
                inputMode="tel"
                className="text-input"
                placeholder="+62 812 3456 7890"
                value={formData.vcard.phone}
                onChange={(e) => updateField('vcard', 'phone', e.target.value)}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-email">
                Email <span className="optional">Opsional</span>
              </label>
              <input
                id="input-vcard-email"
                type="email"
                inputMode="email"
                className="text-input"
                placeholder="budi@perusahaan.id"
                value={formData.vcard.email}
                onChange={(e) => updateField('vcard', 'email', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-org">
                Perusahaan / Bisnis <span className="optional">Opsional</span>
              </label>
              <input
                id="input-vcard-org"
                type="text"
                className="text-input"
                placeholder="Studio Kreatif Nusantara"
                value={formData.vcard.organization}
                onChange={(e) => updateField('vcard', 'organization', e.target.value)}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-title">
                Jabatan <span className="optional">Opsional</span>
              </label>
              <input
                id="input-vcard-title"
                type="text"
                className="text-input"
                placeholder="Product Designer"
                value={formData.vcard.title}
                onChange={(e) => updateField('vcard', 'title', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-web">
                Website <span className="optional">Opsional</span>
              </label>
              <input
                id="input-vcard-web"
                type="url"
                inputMode="url"
                className="text-input"
                placeholder="https://studionusantara.id"
                value={formData.vcard.website}
                onChange={(e) => updateField('vcard', 'website', e.target.value)}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="input-vcard-addr">
                Alamat <span className="optional">Opsional</span>
              </label>
              <input
                id="input-vcard-addr"
                type="text"
                className="text-input"
                placeholder="Jakarta Selatan"
                value={formData.vcard.address}
                onChange={(e) => updateField('vcard', 'address', e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      {activeType === 'whatsapp' && (
        <div className="form-stack">
          <div className="field">
            <label className="field-label" htmlFor="input-wa-phone">
              Nomor WhatsApp
            </label>
            <div className="phone-combo">
              <select
                aria-label="Kode negara"
                className="select-input"
                value={formData.whatsapp.countryCode}
                onChange={(e) => updateField('whatsapp', 'countryCode', e.target.value)}
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <div className="input-wrap">
                <span className="input-prefix-icon">
                  <MessageCircle size={17} />
                </span>
                <input
                  id="input-wa-phone"
                  type="tel"
                  inputMode="tel"
                  className="text-input has-prefix"
                  placeholder="0812 3456 7890"
                  value={formData.whatsapp.phone}
                  onChange={(e) => updateField('whatsapp', 'phone', e.target.value)}
                />
              </div>
            </div>
            {waNormalized && waNormalized.length >= 7 && (
              <span className="helper-line">
                Tautan tujuan: <code>https://wa.me/{waNormalized}</code>
              </span>
            )}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="input-wa-message">
              Pesan Otomatis <span className="optional">Opsional</span>
            </label>
            <textarea
              id="input-wa-message"
              className="text-area"
              rows={3}
              placeholder="Halo, saya ingin bertanya tentang produk atau layanan Anda."
              value={formData.whatsapp.message}
              onChange={(e) => updateField('whatsapp', 'message', e.target.value)}
            />
          </div>
        </div>
      )}

      {activeType === 'email' && (
        <div className="form-stack">
          <div className="field">
            <label className="field-label" htmlFor="input-email-addr">
              Alamat Email Penerima
            </label>
            <div className="input-wrap">
              <span className="input-prefix-icon">
                <Mail size={17} />
              </span>
              <input
                id="input-email-addr"
                type="email"
                inputMode="email"
                className="text-input has-prefix"
                placeholder="halo@bisnisanda.id"
                value={formData.email.address}
                onChange={(e) => updateField('email', 'address', e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="input-email-subject">
              Subjek Email <span className="optional">Opsional</span>
            </label>
            <input
              id="input-email-subject"
              type="text"
              className="text-input"
              placeholder="Pertanyaan mengenai penawaran"
              value={formData.email.subject}
              onChange={(e) => updateField('email', 'subject', e.target.value)}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="input-email-body">
              Isi Pesan <span className="optional">Opsional</span>
            </label>
            <textarea
              id="input-email-body"
              className="text-area"
              rows={3}
              placeholder="Halo tim, saya mendapatkan kontak Anda melalui QR Code."
              value={formData.email.body}
              onChange={(e) => updateField('email', 'body', e.target.value)}
            />
          </div>
        </div>
      )}
    </section>
  );
}
