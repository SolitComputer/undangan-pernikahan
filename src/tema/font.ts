import { Figtree, Gloock } from "next/font/google";

/** Nama pasangan dan judul. */
const judul = Gloock({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--huruf-judul",
});

/** Teks isi, tombol, dan formulir. */
const isi = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--huruf-isi",
});

export const kelasFont = `${judul.variable} ${isi.variable}`;
