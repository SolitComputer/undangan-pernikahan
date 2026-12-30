import type { CSSProperties } from "react";
import { berkasRuas } from "@/lib/melati";

export const latarRonce = (berkas: string): CSSProperties => ({
  backgroundImage: `url(/ronce/${berkas})`,
});

export const latarRuas = (i: number): CSSProperties =>
  latarRonce(berkasRuas[i % berkasRuas.length]);

export interface DataHelai {
  /** Posisi mendatar, persen */
  x: number;
  /** Panjang: persen tinggi layar, atau persen ruang di atas nama */
  p: number;
  skala: number;
  /** "lebar": hanya di laptop. "sempit": hanya di HP dan tablet */
  layar?: "lebar" | "sempit";
}

interface Props {
  lapis: "belakang" | "tengah" | "depan";
  daftar: DataHelai[];
}

type GayaHelai = CSSProperties & Record<`--${string}`, string | number>;

const AYUNAN = { belakang: 0.45, tengah: 0.8, depan: 1.1 };

/** Satu lapis kedalaman tirai ronce. */
export function LapisHelai({ lapis, daftar }: Props) {
  return (
    <div className={`tirai tirai-${lapis}`} aria-hidden="true">
      {daftar.map(({ x, p, skala, layar }, i) => {
        // Dari dalam ke luar: helai di tengah layar bergerak lebih dulu.
        const dariTengah = Math.min(Math.abs(x - 50), 50);
        const gaya: GayaHelai = {
          "--x": `${x}%`,
          "--p": p,
          "--s": skala,
          "--geser": (i * 137 + skala * 100) % 480,
          "--arah": x < 50 ? -1 : 1,
          "--tunda": `${Math.round(dariTengah * 7)}ms`,
          "--ayunan": `${(AYUNAN[lapis] * (0.8 + ((i * 7) % 5) * 0.1)).toFixed(2)}deg`,
          "--lama": `${5.5 + ((i * 11) % 7) * 0.6}s`,
          "--mulai": `${-((i * 17) % 11)}s`,
        };
        return (
          <div key={`${x}-${layar}`} className="helai" data-layar={layar} style={gaya}>
            <div className="helai-ayun">
              <div className="helai-ronce" style={latarRuas(i)} />
              <div className="ujung" style={latarRonce("ujung.svg")} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
