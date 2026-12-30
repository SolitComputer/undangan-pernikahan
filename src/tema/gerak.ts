/**
 * Durasi dan irama semua animasi. Animasi buka: tunda + sibak tidak boleh
 * lebih dari 1,8 detik.
 */
export const variabelGerak: Record<`--${string}`, string> = {
  /** Satu helai ronce menyingkir */
  "--gerak-sibak": "1200ms",
  /** Nama pasangan menuju tempatnya di halaman isi */
  "--gerak-nama": "1000ms",
  "--gerak-nama-tunda": "480ms",
  /** Isi undangan muncul */
  "--gerak-isi": "450ms",
  "--gerak-isi-tunda": "1250ms",
  /** Saat semua sudah di tempatnya dan sampul dilepas */
  "--gerak-selesai": "1600ms",
  /** Kuncup menjadi bunga */
  "--gerak-mekar": "1100ms",
  /** Amplop dan hal kecil lain */
  "--gerak-sedang": "450ms",
  /** Tombol ditekan */
  "--gerak-tekan": "140ms",
  "--irama": "cubic-bezier(0.22, 0.8, 0.24, 1)",
  "--irama-berat": "cubic-bezier(0.55, 0, 0.2, 1)",
};
