/** Kelas Tailwind yang dipakai bersama. */

const dasarTombol =
  "tekan inline-flex min-h-13 items-center justify-center rounded-full px-7 py-3 text-center font-semibold leading-tight";

/** Tombol utama. Warnanya mengikuti langit, dari malam ke pagi. */
export const kelasTombol = `${dasarTombol} bg-(--teks) text-(--balik)`;

/** Tombol di atas kertas putih. */
export const kelasTombolMarun = `${dasarTombol} bg-marun text-melati`;

/** Tautan bergaris bawah yang tetap mudah diketuk. */
export const kelasTautan =
  "tekan inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-[6px]";

export const kelasIsian =
  "isian block w-full min-h-13 rounded-none border-0 border-b border-(--teks)/55 bg-transparent px-0 py-2 text-xl text-(--teks)";

export const kelasLabel = "block text-(--aksen)";
