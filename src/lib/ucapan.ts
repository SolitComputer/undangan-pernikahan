/**
 * Satu-satunya pintu ke data ucapan. Komponen hanya mengenal `sumberUcapan`.
 *
 * Untuk pindah ke Supabase: buat objek baru yang memenuhi `SumberUcapan`
 * (ambil = select, kirim = insert), isi `keterangan` dengan "", lalu ganti
 * baris `export const sumberUcapan` di bawah. Komponen tidak perlu diubah.
 */
export interface Ucapan {
  id: string;
  nama: string;
  pesan: string;
  /** ISO 8601 */
  dibuatPada: string;
}

export type UcapanBaru = Pick<Ucapan, "nama" | "pesan">;

export interface SumberUcapan {
  /** Tampil di bawah formulir. Kosongkan kalau tidak perlu. */
  keterangan: string;
  /** Terbaru di urutan pertama. */
  ambil(): Promise<Ucapan[]>;
  kirim(baru: UcapanBaru): Promise<Ucapan>;
}

export const BATAS_NAMA = 60;
export const BATAS_PESAN = 300;

const KUNCI = "undangan:ucapan";

function adalahUcapan(x: unknown): x is Ucapan {
  if (typeof x !== "object" || x === null) return false;
  const u = x as Partial<Record<keyof Ucapan, unknown>>;
  return [u.id, u.nama, u.pesan, u.dibuatPada].every(
    (v) => typeof v === "string",
  );
}

function bacaLokal(): Ucapan[] {
  try {
    const isi: unknown = JSON.parse(localStorage.getItem(KUNCI) ?? "[]");
    return Array.isArray(isi) ? isi.filter(adalahUcapan) : [];
  } catch {
    return [];
  }
}

const sumberLokal: SumberUcapan = {
  keterangan: "Mode contoh, ucapan hanya tersimpan di perangkat ini",

  async ambil() {
    return bacaLokal();
  },

  async kirim({ nama, pesan }) {
    const ucapan: Ucapan = {
      // crypto.randomUUID tidak ada di halaman http biasa.
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      nama: nama.trim().slice(0, BATAS_NAMA),
      pesan: pesan.trim().slice(0, BATAS_PESAN),
      dibuatPada: new Date().toISOString(),
    };
    localStorage.setItem(KUNCI, JSON.stringify([ucapan, ...bacaLokal()]));
    return ucapan;
  },
};

export const sumberUcapan: SumberUcapan = sumberLokal;
