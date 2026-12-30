# Undangan pernikahan digital

Undangan satu halaman, hasil build berupa berkas statis. Dibuat dengan Next.js, TypeScript, dan Tailwind CSS, tanpa dependency tambahan.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # hasil di folder out/
```

`npm run build` butuh internet untuk mengambil font dari Google Fonts. Setelah jadi, font ikut tersimpan di `out/`.

## Mengganti data pasangan

Semua isi ada di `src/data/undangan.ts`.

| Yang diganti | Tempatnya |
| --- | --- |
| Nama dan orang tua | `mempelai.pasangan` |
| Kutipan pembuka (opsional) | `mempelai.kutipan` |
| Acara, jam, tempat, peta | `acara.daftar`, `label` bebas: akad, pemberkatan, dan lain-lain |
| Zona waktu | `zonaWaktu`, contoh WITA: `Asia/Makassar`, `+08:00` |
| Nomor WhatsApp | `konfirmasi.nomorWhatsapp`, contoh `6281200000000` |
| Rekening | `kado.rekening`, ubah `contoh` menjadi `false` |
| Alamat situs dan teks pratinjau | `situs` |

Sebelum dipakai untuk undangan asli:

1. Ubah `isDemo` menjadi `false` supaya halaman tidak lagi noindex.
2. Isi `situs.url` dengan alamat asli, tanpa garis miring di akhir. Pratinjau WhatsApp bergantung pada ini.
3. Kosongkan `footer` dan `ucapan.contoh`.
4. Hubungkan ucapan ke database (lihat bawah). Versi contoh hanya menyimpan di perangkat tamu.

**Mematikan bagian:** ubah nilainya menjadi `false` di `tampilkan`. Bagian yang datanya kosong otomatis tidak tampil.

**Foto:** taruh di `public/images`, lalu ganti `src`, `alt`, `lebar`, dan `tinggi`. Kecilkan dulu ke lebar sekitar 1600px karena gambar tidak dioptimalkan otomatis.

**Musik:** taruh di `public/audio/musik.mp3`, lalu build ulang. Pakai lagu yang Anda punya izinnya. Tanpa berkas ini, tombol musik tidak tampil.

**Warna, font, dan durasi animasi:** `src/tema/warna.ts`, `font.ts`, dan `gerak.ts`. Kalau mengganti warna langit (`malam`, `marun`, `mawar`, `fajar`), periksa lagi keterbacaan teks di sepanjang halaman. Ronce dan gambar pratinjau ikut berubah saat build. Untuk ilustrasi contoh, jalankan `npm run ilustrasi` (butuh Node 22.6 ke atas). Gambar pratinjau memakai berkas font sendiri di `src/assets/font`.

**Ucapan ke Supabase:** cukup ubah `src/lib/ucapan.ts`. Buat objek baru dengan bentuk `SumberUcapan`, lalu ganti baris `export const sumberUcapan`.

## Link per tamu

Tambahkan `?to=` dan nama tamu. Spasi ditulis `+`:

```
https://undangan.example.com/?to=Bapak+Andi
https://undangan.example.com/?to=Keluarga+Ibu+Sri
```

Tanda `&` ditulis `%26`, contoh `?to=Budi+%26+Sinta`. Nama dibatasi 60 karakter. Tanpa `?to=`, yang tampil "Tamu undangan".

## Deploy ke Nginx

Undangan harus berada di akar domain atau subdomain, bukan di subfolder.

```bash
npm run build
rsync -av --delete out/ user@server:/var/www/undangan/
```

`--delete` menghapus isi lama di folder tujuan, jadi pastikan foldernya khusus untuk undangan ini.

```nginx
server {
    listen 80;
    server_name undangan.example.com;
    root /var/www/undangan;

    gzip on;
    gzip_types text/css application/javascript image/svg+xml;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    location /_next/static/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Supaya tombol kalender dikenali HP
    location /kalender/ {
        types { text/calendar ics; }
    }

    error_page 404 /404.html;
}
```

Pasang HTTPS, misalnya `sudo certbot --nginx -d undangan.example.com`.
