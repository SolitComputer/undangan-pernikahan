/**
 * Semua warna undangan. Ganti di sini, seluruh halaman, ronce, dan gambar
 * Open Graph ikut berubah. Ilustrasi di public/images dibuat ulang dengan
 * `npm run ilustrasi`.
 */
export const warna = {
  /** Langit, dari sampul sampai penutup */
  malam: "#2B0713",
  marun: "#4A1024",
  mawar: "#8E3145",
  fajar: "#F3CFC6",
  /** Cahaya matahari di dasar layar penutup */
  cahayaPagi: "#FBEBDD",
  /** Bayangan jatuh dan latar galeri */
  marunTua: "#1F040D",
  /** Bidang gelap di ilustrasi */
  marunMuda: "#5C1B31",
  /** Teks, kertas, dan bunga */
  melati: "#FFFDF7",
  /** Sisi teduh kelopak */
  melatiTeduh: "#E9DCC9",
  /** Bayangan di sela kelopak */
  melatiBayang: "#C9A9A2",
  /** Kuncup dan tangkai */
  kuncup: "#8A9A5B",
  /** Aksen */
  merahMuda: "#E9B7B0",
} as const;

export type Warna = { readonly [K in keyof typeof warna]: string };

/** Dipasang sebagai CSS variable di <html>, lalu dipakai Tailwind di globals.css. */
export const variabelWarna: Record<`--${string}`, string> = {
  "--malam": warna.malam,
  "--marun": warna.marun,
  "--mawar": warna.mawar,
  "--fajar": warna.fajar,
  "--cahaya-pagi": warna.cahayaPagi,
  "--marun-tua": warna.marunTua,
  "--melati": warna.melati,
  "--melati-teduh": warna.melatiTeduh,
  "--melati-bayang": warna.melatiBayang,
  "--kuncup": warna.kuncup,
  "--merah-muda": warna.merahMuda,
};
