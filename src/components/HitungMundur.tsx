"use client";

import { useSyncExternalStore } from "react";

interface Props {
  /** Milidetik UTC. Zona waktu acara sudah dihitung di server. */
  mulai: number;
  selesai: number;
  saatBerlangsung: string;
  setelahSelesai: string;
}

const langganan = (beritahu: () => void) => {
  const id = setInterval(beritahu, 1000);
  return () => clearInterval(id);
};
const detikKini = () => Math.floor(Date.now() / 1000);
const detikServer = () => null;

export function HitungMundur({
  mulai,
  selesai,
  saatBerlangsung,
  setelahSelesai,
}: Props) {
  const kini = useSyncExternalStore<number | null>(
    langganan,
    detikKini,
    detikServer,
  );

  if (kini !== null && kini * 1000 >= mulai) {
    return (
      <p className="mt-20 max-w-md font-judul text-3xl leading-snug">
        {kini * 1000 >= selesai ? setelahSelesai : saatBerlangsung}
      </p>
    );
  }

  const sisa = kini === null ? null : Math.floor(mulai / 1000) - kini;
  const satuan: [string, number | null][] = [
    ["hari", sisa && Math.floor(sisa / 86400)],
    ["jam", sisa && Math.floor(sisa / 3600) % 24],
    ["menit", sisa && Math.floor(sisa / 60) % 60],
    ["detik", sisa && sisa % 60],
  ];

  const [[, hari], ...lain] = satuan;

  return (
    <div role="timer" aria-label="Hitung mundur menuju acara" className="mt-20">
      <p className="font-judul text-[clamp(6.5rem,36vw,11rem)] leading-[0.8] tracking-normal">
        <Angka nilai={hari} />
      </p>
      <p className="mt-4 text-xl">hari lagi</p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
        {lain.map(([nama, nilai]) => (
          <span key={nama} className="flex items-baseline gap-1.5">
            <span className="font-judul text-3xl">
              <Angka nilai={nilai} digit={2} />
            </span>
            {nama}
          </span>
        ))}
      </p>
    </div>
  );
}

/** Gloock tidak punya angka berlebar tetap, jadi tiap digit diberi kotak sama. */
function Angka({ nilai, digit = 1 }: { nilai: number | null; digit?: number }) {
  const teks = nilai === null ? "–".repeat(digit) : String(nilai).padStart(digit, "0");
  return (
    <>
      <span className="sr-only">{teks}</span>
      <span aria-hidden="true">
        {[...teks].map((d, i) => (
          <span key={i} className="inline-block w-[0.58em] text-center">
            {d}
          </span>
        ))}
      </span>
    </>
  );
}
