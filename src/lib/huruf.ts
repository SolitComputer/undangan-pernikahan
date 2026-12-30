/**
 * Perkiraan lebar teks Gloock dalam satuan em. Dipakai untuk menentukan ukuran
 * nama di server, supaya nama pendek tampil sebesar mungkin dan nama panjang
 * tetap muat, tanpa mengukur di browser.
 */
export function lebarHuruf(teks: string): number {
  let em = 0;
  for (const h of teks) {
    if (/[MW]/.test(h)) em += 0.98;
    else if (/[mw]/.test(h)) em += 0.86;
    else if (/[A-Z]/.test(h)) em += 0.74;
    else if (/[ijlftI.,' ]/.test(h)) em += 0.33;
    else if (h === "r" || h === "s") em += 0.44;
    else em += 0.56;
  }
  return em;
}

/** Nama dua kata disusun ke bawah, supaya hurufnya tetap besar. */
export const barisNama = (nama: string): string => nama.trim().split(/\s+/).join("\n");

/** Lebar kata terpanjang dalam satu nama. */
export const lebarKata = (nama: string): number =>
  Math.max(1, ...nama.trim().split(/\s+/).map(lebarHuruf));
