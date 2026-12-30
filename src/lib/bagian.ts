import type { NamaBagian, Undangan } from "@/data/tipe";

export const MOMEN_MAKSIMAL = 3;

/** Bagian tampil kalau dinyalakan di data dan isinya tidak kosong. */
export function bagianTampil(u: Undangan, nama: NamaBagian): boolean {
  if (!u.tampilkan[nama]) return false;
  switch (nama) {
    case "mempelai":
      return u.mempelai.pasangan.some((m) => m.namaLengkap !== "");
    case "acara":
      return u.acara.daftar.length > 0;
    case "cerita":
      return u.cerita.momen.length > 0;
    case "galeri":
      return u.galeri.foto.length > 0;
    case "konfirmasi":
      return u.konfirmasi.judul !== "";
    case "ucapan":
      return u.ucapan.judul !== "";
    case "kado":
      return u.kado.rekening.length > 0;
    case "penutup":
      return u.penutup.pesan !== "" || u.penutup.judul !== "";
  }
}
