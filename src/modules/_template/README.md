# Template modul React

Template ini menggunakan React dan TypeScript. Salin folder `_template` menjadi nama fitur, lalu sesuaikan model, endpoint, dan nama service. Modul memakai `HttpClient` dari aplikasi, sehingga komponen dan service dapat menggunakan satu konfigurasi API untuk web maupun aplikasi Capacitor.

## Isi

- `types.ts`: model serta payload.
- `constants.ts`: nama modul dan path API.
- `service.ts`: operasi list, detail, create, update, dan delete.
- `hooks/useItems.ts`: state pemuatan data dasar.
- `components/ItemForm.tsx`: contoh form.
- `components/ItemTable.tsx`: contoh tabel.
- `index.ts`: ekspor publik modul.

## Contoh integrasi

```tsx
import { httpClient } from '../../shared/http-client';
import { ItemTable, useItems } from './items';

export function ItemsPage() {
  const { items, loading, error } = useItems(httpClient);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p role="alert">{error}</p>;
  return <ItemTable items={items} />;
}
```

Sesuaikan path import berdasarkan lokasi halaman. Aplikasi perlu menyediakan `HttpClient`; jangan membuat konfigurasi fetch yang berbeda di setiap modul. Tambahkan validasi form, notifikasi, pagination, dan tes sesuai kebutuhan produk.
