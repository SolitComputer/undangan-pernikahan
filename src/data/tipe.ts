export interface Gambar {
  /** Alamat berkas di folder public, contoh: "/images/foto-1.jpg" */
  src: string;
  /** Penjelasan gambar untuk pembaca layar */
  alt: string;
  lebar: number;
  tinggi: number;
}

export interface Mempelai {
  /** Nama pendek, tampil di sampul */
  panggilan: string;
  namaLengkap: string;
  /** Contoh: "Putra dari" atau "Putri kedua dari" */
  keterangan: string;
  orangTua: string;
  foto?: Gambar;
}

export interface Acara {
  /** Huruf kecil tanpa spasi. Menjadi nama berkas kalender, contoh: "akad" */
  id: string;
  /** Bebas: "Akad nikah", "Pemberkatan", "Resepsi", dan seterusnya */
  label: string;
  /** Format TTTT-BB-HH */
  tanggal: string;
  /** Format JJ:MM */
  mulai: string;
  /** Format JJ:MM. Boleh dikosongkan, kalender memakai durasi 2 jam */
  selesai?: string;
  tempat: string;
  alamat: string;
  /** Tautan Google Maps. Kosongkan untuk menyembunyikan tombol peta */
  petaUrl: string;
}

export interface Momen {
  waktu: string;
  judul: string;
  cerita: string;
}

export interface FotoGaleri extends Gambar {
  keterangan: string;
  /** true: foto memenuhi lebar galeri. false: setengah lebar */
  penuh: boolean;
}

export interface Rekening {
  bank: string;
  nomor: string;
  atasNama: string;
  /** true: tampil label "contoh" */
  contoh: boolean;
}

export interface UcapanContoh {
  nama: string;
  pesan: string;
}

export type NamaBagian =
  | "mempelai"
  | "acara"
  | "cerita"
  | "galeri"
  | "konfirmasi"
  | "ucapan"
  | "kado"
  | "penutup";

export interface Undangan {
  /** true: halaman noindex */
  isDemo: boolean;
  situs: {
    /** Alamat situs tanpa garis miring di akhir. Dipakai gambar pratinjau WhatsApp */
    url: string;
    judul: string;
    deskripsi: string;
  };
  /** Ubah ke false untuk mematikan satu bagian */
  tampilkan: Record<NamaBagian, boolean>;
  zonaWaktu: {
    iana: string;
    /** Selisih dari UTC, contoh "+07:00" */
    selisih: string;
    singkatan: string;
  };
  sampul: {
    pengantar: string;
    sapaanTamu: string;
    tamuBawaan: string;
  };
  mempelai: {
    pembuka: string;
    /** Opsional. Kosongkan teksnya supaya tidak tampil */
    kutipan: { teks: string; sumber: string };
    pasangan: [Mempelai, Mempelai];
  };
  acara: {
    judul: string;
    daftar: Acara[];
    hitungMundur: {
      tampil: boolean;
      /** Tampil sejak acara pertama mulai sampai acara terakhir selesai */
      saatBerlangsung: string;
      setelahSelesai: string;
    };
  };
  cerita: { judul: string; momen: Momen[] };
  galeri: { judul: string; foto: FotoGaleri[] };
  konfirmasi: {
    judul: string;
    pengantar: string;
    /** Format internasional tanpa tanda plus, contoh "6281200000000" */
    nomorWhatsapp: string;
    maksimalTamu: number;
  };
  ucapan: { judul: string; pengantar: string; contoh: UcapanContoh[] };
  kado: { judul: string; pengantar: string; rekening: Rekening[] };
  penutup: { judul: string; pesan: string; salam: string };
  /** Kosongkan src kalau tidak memakai musik */
  musik: { src: string };
  footer: string;
}
