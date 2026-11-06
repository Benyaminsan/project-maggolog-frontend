# project-maggolog-frontend

Kerangka awal untuk aplikasi frontend. Repository ini belum memiliki framework atau build tool yang terdeteksi, jadi template modul di `src/modules/_template` sengaja dibuat netral dan tidak bergantung pada React, Vue, atau framework tertentu.

## Struktur modul

```text
src/
└── modules/
    └── _template/
        ├── README.md
        ├── constants.ts
        ├── index.ts
        ├── service.ts
        └── types.ts
```

Salin folder `_template`, ganti namanya dengan nama fitur (misalnya `products` atau `profile`), lalu sesuaikan tipe, endpoint, dan service untuk kebutuhan modul tersebut. Hapus atau tambahkan folder `components/`, `hooks/`, `pages/`, dan `utils/` sesuai framework dan kompleksitas fitur.

## Prinsip penggunaan

- Kelompokkan kode berdasarkan fitur/modul, bukan hanya berdasarkan jenis file global.
- Jaga agar detail implementasi modul tetap berada di dalam foldernya.
- Ekspor API publik modul melalui `index.ts`.
- Pindahkan kode yang benar-benar dipakai bersama ke folder bersama, misalnya `src/shared/`.
- Jangan menaruh rahasia atau kredensial di kode frontend.

## Menjalankan proyek

Belum ada konfigurasi framework, package manager, atau script aplikasi di repository ini. Tambahkan konfigurasi yang sesuai dengan stack frontend yang dipilih sebelum menjalankan atau membangun aplikasi.
