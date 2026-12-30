import { berkasRuas } from "@/lib/melati";
import { gambarRonceIsi } from "./bitmap";
import { PenggerakRonce } from "./PenggerakRonce";

/** Cukup untuk halaman sepanjang kira-kira 16.000px. Kelebihannya terpotong. */
const JUMLAH_RUAS = 40;
/** Urutan ruas dibuat tidak berulang teratur. */
const URUTAN = [0, 1, 2, 1, 0, 2, 0, 1, 1, 2];

/** Satu untai panjang yang menyambung dari sampul sampai penutup. */
export function RonceUtama() {
  return (
    <PenggerakRonce>
      <div className="ronce-klip">
        <div className="ronce-isi">
          {Array.from({ length: JUMLAH_RUAS }, (_, i) => (
            <div
              key={i}
              className="ruas"
              {...gambarRonceIsi(berkasRuas[URUTAN[i % URUTAN.length]])}
            />
          ))}
        </div>
      </div>
      <div className="ronce-ujung ujung" {...gambarRonceIsi("ujung.svg")} />
    </PenggerakRonce>
  );
}
