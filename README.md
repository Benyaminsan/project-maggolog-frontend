# project-maggolog-frontend

Frontend ringan berbasis **React + TypeScript + Vite**. Untuk mendistribusikan aplikasi yang sama sebagai Android/iOS, gunakan **Capacitor** sebagai pembungkus native. Pendekatan ini menjaga UI dan integrasi API tetap berbagi kode antara web dan aplikasi.

## Persyaratan

- Node.js versi LTS
- npm
- Untuk build mobile: Android Studio (Android) atau Xcode pada macOS (iOS)

## Mulai

```bash
npm install
npm run dev
```

Buka URL lokal yang dicetak Vite di terminal.

## Build web

```bash
npm run build
npm run preview
```

## Konfigurasi API

Buat file `.env` lokal (jangan commit nilai rahasia) dan isi URL backend:

```env
VITE_API_URL=https://api.example.com
```

`src/shared/http-client.ts` menyediakan client HTTP sederhana untuk modul. Tambahkan autentikasi dan kebijakan penanganan error sesuai backend aplikasi. Jangan simpan secret atau private API key dalam variabel `VITE_*`, karena nilainya akan masuk ke bundle frontend.

## Build aplikasi Android/iOS dengan Capacitor

Pasang platform yang dibutuhkan satu kali:

```bash
npm install @capacitor/android @capacitor/ios
npx cap add android
npx cap add ios
```

Bangun web dan sinkronkan hasil build ke platform native:

```bash
npm run build
npm run cap:sync
npm run cap:open:android
# atau: npm run cap:open:ios
```

Perintah iOS memerlukan macOS dan Xcode. Untuk perubahan UI berikutnya, ulangi `npm run build` lalu `npm run cap:sync`.

## Struktur modul

```text
src/
├── modules/
│   └── _template/       # Salin untuk memulai fitur baru
├── shared/
│   └── http-client.ts   # Client API lintas modul
├── App.tsx
├── main.tsx
└── styles.css
```

Salin `src/modules/_template` menjadi folder fitur, ubah tipe dan endpointnya, lalu ekspor API publik fitur dari `index.ts`. Komponen modul dapat dihubungkan ke router atau halaman yang dipilih saat kebutuhan routing ditetapkan.
