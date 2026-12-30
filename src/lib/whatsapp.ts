export interface Konfirmasi {
  nama: string;
  hadir: boolean;
  jumlah: number;
}

/** "0812-0000-0000" atau "+62 812..." menjadi "62812...". */
export function rapikanNomor(nomor: string): string {
  return nomor.replace(/\D/g, "").replace(/^0/, "62");
}

export function pesanKonfirmasi(k: Konfirmasi, pasangan: string): string {
  const kabar = k.hadir
    ? `Dengan senang hati saya akan hadir. Jumlah tamu: ${k.jumlah} orang.`
    : "Mohon maaf, saya belum bisa hadir. Doa terbaik untuk kalian berdua.";
  return `Halo ${pasangan}, saya ${k.nama}.\n${kabar}`;
}

export function tautanWhatsapp(nomor: string, pesan: string): string {
  return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
}
