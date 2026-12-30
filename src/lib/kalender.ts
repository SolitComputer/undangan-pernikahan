import type { Acara, Undangan } from "@/data/tipe";
import { saatMulai, saatSelesai } from "./waktu";

export const berkasKalender = (acara: Acara): string => `${acara.id}.ics`;

const waktuUtc = (d: Date): string =>
  d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const amankan = (teks: string): string =>
  teks.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");

/** Standar iCalendar membatasi satu baris 75 byte. */
function lipat(baris: string): string {
  const hasil: string[] = [];
  let kini = "";
  for (const huruf of baris) {
    if (Buffer.byteLength(kini + huruf) > 74) {
      hasil.push(kini);
      kini = " ";
    }
    kini += huruf;
  }
  return [...hasil, kini].join("\r\n");
}

/** Isi berkas .ics untuk satu acara. Dibuat saat build. */
export function isiKalender(u: Undangan, acara: Acara): string {
  const [satu, dua] = u.mempelai.pasangan;
  const nama = `${satu.panggilan} & ${dua.panggilan}`;
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Pernikahan//ID",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${acara.id}-${acara.tanggal}@${new URL(u.situs.url).hostname}`,
      `DTSTAMP:${waktuUtc(new Date())}`,
      `DTSTART:${waktuUtc(saatMulai(acara, u.zonaWaktu))}`,
      `DTEND:${waktuUtc(saatSelesai(acara, u.zonaWaktu))}`,
      `SUMMARY:${amankan(`${acara.label} ${nama}`)}`,
      `LOCATION:${amankan(`${acara.tempat}, ${acara.alamat}`)}`,
      `URL:${u.situs.url}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ]
      .map(lipat)
      .join("\r\n") + "\r\n"
  );
}
