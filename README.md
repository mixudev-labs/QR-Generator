# QR Studio

Pembuat QR Code berbasis React untuk membuat QR Code profesional dari URL, teks, Wi-Fi, kontak, WhatsApp, dan email. Semua proses berjalan lokal di browser tanpa backend dan tanpa pelacakan.

## Fitur

- Membuat QR Code untuk:
  - URL website, katalog, atau menu
  - Teks, catatan, kode promo, dan pesan singkat
  - Wi-Fi dengan dukungan jaringan tersembunyi
  - Kontak digital vCard
  - Chat WhatsApp dengan pesan awal
  - Email dengan subjek dan isi pesan
- Menyesuaikan tampilan QR Code:
  - Pola titik dan sudut
  - Warna solid atau gradasi
  - Latar transparan
  - Logo bawaan atau logo sendiri
  - Error correction level
  - Margin QR Code
- Pratinjau langsung saat data atau gaya diubah.
- Mengunduh QR Code dalam format PNG, SVG, atau JPEG.
- Menyalin gambar QR Code atau data terenkodenya.
- Tema terang dan gelap untuk antarmuka.
- Layout responsif dengan kontrol mobile.
- Validasi warna untuk membantu menjaga keterbacaan QR Code.

## Teknologi

- React 19
- Vite 8
- JavaScript (ES modules)
- `qr-code-styling` untuk rendering dan ekspor QR Code
- `lucide-react` untuk ikon
- Oxlint untuk linting

## Prasyarat

- Node.js versi 20 atau lebih baru
- npm versi 10 atau lebih baru

Periksa versi yang terpasang:

```bash
node --version
npm --version
```

## Instalasi

1. Clone repository:

   ```bash
   git clone https://github.com/mixudev-labs/QR-Generator.git
   cd QR-Generator
   ```

2. Pasang dependency:

   ```bash
   npm install
   ```

3. Jalankan server development:

   ```bash
   npm run dev
   ```

4. Buka URL yang ditampilkan Vite, biasanya `http://localhost:5173`.

Tidak ada file environment atau service backend yang diperlukan.

## Command

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Menjalankan server development Vite dengan hot reload |
| `npm run build` | Membuat build produksi ke folder `dist/` |
| `npm run preview` | Menjalankan preview lokal dari build produksi |
| `npm run lint` | Menjalankan Oxlint pada source code |

Sebelum membuat commit, jalankan pemeriksaan berikut:

```bash
npm run lint
npm run build
```

## Cara menggunakan

1. Pilih tipe QR Code pada panel tujuan.
2. Isi data yang diperlukan.
3. Atur warna, pola, logo, dan opsi lanjutan jika diperlukan.
4. Periksa pratinjau dan indikator ECC.
5. Pilih format dan resolusi unduhan.
6. Klik **Unduh QR**.

Untuk QR Code yang mudah dipindai:

- Gunakan kontras tinggi antara foreground dan background.
- Pastikan logo tidak terlalu besar.
- Gunakan error correction level yang lebih tinggi saat memakai logo.
- Uji hasil unduhan dengan beberapa aplikasi pemindai sebelum dipublikasikan.

## Format data

Aplikasi menghasilkan payload standar berikut:

- **URL:** URL dinormalisasi dengan `https://` jika protokol tidak ditulis.
- **Wi-Fi:** format QR Wi-Fi standar, termasuk SSID, keamanan, password, dan status hidden.
- **vCard:** vCard 3.0.
- **WhatsApp:** URL `https://wa.me/<nomor>` dengan pesan ter-encode jika tersedia.
- **Email:** URL `mailto:` dengan subject dan body ter-encode.

## Deployment

Build aplikasi secara lokal:

```bash
npm run build
```

Deploy folder `dist/` ke static hosting seperti GitHub Pages, Netlify, Vercel, atau server web statis lain. Karena aplikasi adalah SPA, hosting perlu mengarahkan route yang tidak ditemukan ke `index.html` jika routing ditambahkan di masa depan.

## Struktur utama

```text
src/
├── App.jsx                    # State utama dan layout aplikasi
├── components/                # Form, preview, selector, dan panel customization
├── constants/qrDefaults.js    # Tipe tujuan dan nilai default
├── hooks/                     # Hook tema dan toast
├── utils/qrPayload.js         # Validasi serta pembentukan payload QR
└── index.css                  # Design tokens dan responsive layout
```

## Kontribusi

1. Buat branch dari `main`.
2. Pasang dependency dengan `npm install`.
3. Implementasikan perubahan dalam scope sekecil mungkin.
4. Jalankan `npm run lint` dan `npm run build`.
5. Pastikan fitur utama tetap dapat membuat dan mengunduh QR Code.
6. Buat pull request dengan ringkasan perubahan dan langkah pengujian.

Jangan commit `node_modules/`, `dist/`, file `.env`, atau data pribadi.

## Privasi

Data QR Code diproses di browser pengguna. Repository ini tidak menyediakan backend, analytics, atau penyimpanan data pengguna.

## Lisensi

Lisensi belum ditentukan. Tambahkan file `LICENSE` sebelum distribusi open source secara resmi.
