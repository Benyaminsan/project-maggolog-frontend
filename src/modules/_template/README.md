# Template modul frontend

Folder ini adalah contoh kerangka modul yang tidak terikat pada framework tertentu. Salin folder ini, ubah nama `_template` menjadi nama fitur, lalu ganti nama tipe `Item` dan path API `/items` sesuai domain aplikasi.

## Isi folder

- `types.ts`: tipe data dan input yang digunakan modul.
- `constants.ts`: konstanta spesifik modul, termasuk path API contoh.
- `service.ts`: kontrak HTTP dan fungsi akses data modul.
- `index.ts`: ekspor publik modul.

## Integrasi

Service menerima `HttpClient` dari aplikasi, sehingga konfigurasi `fetch`, autentikasi, dan penanganan error dapat tetap dikelola di luar modul. Implementasikan kontrak `HttpClient` menggunakan client HTTP yang dipakai aplikasi, lalu berikan implementasi itu saat membuat service.

Contoh:

```ts
import { createItemsService } from './src/modules/items';
import { httpClient } from './src/shared/http-client';

const itemsService = createItemsService(httpClient);
const items = await itemsService.list();
```

Sesuaikan contoh import dan endpoint dengan struktur aplikasi serta API backend. Tambahkan komponen UI, halaman, hooks, atau tes di dalam modul bila diperlukan oleh framework yang dipilih.
