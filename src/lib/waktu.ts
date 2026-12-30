import type { Acara, Undangan } from "@/data/tipe";

type Zona = Undangan["zonaWaktu"];

const DURASI_BAWAAN = 2 * 60 * 60 * 1000;

export function saatMulai(acara: Acara, zona: Zona): Date {
  return new Date(`${acara.tanggal}T${acara.mulai}:00${zona.selisih}`);
}

export function saatSelesai(acara: Acara, zona: Zona): Date {
  if (acara.selesai)
    return new Date(`${acara.tanggal}T${acara.selesai}:00${zona.selisih}`);
  return new Date(saatMulai(acara, zona).getTime() + DURASI_BAWAAN);
}

/** "Sabtu, 12 Juni 2027" */
export function tanggalPanjang(acara: Acara, zona: Zona): string {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: zona.iana,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(saatMulai(acara, zona));
}

/** "11.00-14.00 WIB" */
export function jamAcara(acara: Acara, zona: Zona): string {
  const titik = (jam: string) => jam.replace(":", ".");
  const akhir = acara.selesai ? `-${titik(acara.selesai)}` : "";
  return `${titik(acara.mulai)}${akhir} ${zona.singkatan}`;
}

/** Acara diurutkan dari yang paling awal. */
export function urutAcara(daftar: Acara[], zona: Zona): Acara[] {
  return daftar.toSorted(
    (a, b) => saatMulai(a, zona).getTime() - saatMulai(b, zona).getTime(),
  );
}

/** Tanggal dipecah untuk kartu acara: "Sabtu", "12", "Juni 2027" */
export function bagianTanggal(acara: Acara, zona: Zona) {
  const format = (pilihan: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("id-ID", { timeZone: zona.iana, ...pilihan }).format(
      saatMulai(acara, zona),
    );
  return {
    hari: format({ weekday: "long" }),
    tanggal: format({ day: "numeric" }),
    bulan: format({ month: "long", year: "numeric" }),
  };
}
