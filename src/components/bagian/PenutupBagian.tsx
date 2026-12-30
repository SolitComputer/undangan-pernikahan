import type { CSSProperties } from "react";
import { gambarRonceIsi } from "@/components/ronce/bitmap";
import { KuncupMekar } from "@/components/ronce/Mekar";
import { undangan } from "@/data/undangan";
import { barisNama, lebarKata } from "@/lib/huruf";
import { kelasBagian } from "./Bagian";

/** Untaian utama berbelok ke tengah dan berakhir menjadi satu bunga mekar. */
export function PenutupBagian() {
  const { judul, pesan, salam } = undangan.penutup;
  const [satu, dua] = undangan.mempelai.pasangan;
  const lebar = Math.max(
    lebarKata(satu.panggilan),
    lebarKata(dua.panggilan) + 0.95,
  );
  const gaya: CSSProperties & Record<"--lebar-nama", string> = {
    "--lebar-nama": lebar.toFixed(2),
  };
  return (
    <section
      id="penutup"
      aria-labelledby="judul-penutup"
      data-langit={3}
      className={`${kelasBagian} pt-[14svh]! pb-12!`}
      style={gaya}
    >
      <div className="akhir" aria-hidden="true">
        <div className="akhir-belok" data-ujung-ronce {...gambarRonceIsi("belok.svg")} />
        <KuncupMekar className="mekar-akhir" />
      </div>
      <div className="mt-6 max-w-140">
        {/* Di laptop nama pasangan sudah ada di sampul, tepat di sebelahnya. */}
        <p className="lg:hidden">{salam}</p>
        <p className="nama-akhir mt-3 lg:hidden">
          <span className="block">{barisNama(satu.panggilan)}</span>
          <span className="block">
            <span className="text-mawar">&amp;</span> {barisNama(dua.panggilan)}
          </span>
        </p>
        <h2 id="judul-penutup" className="mt-8 font-judul text-2xl leading-tight lg:mt-0 lg:text-(length:--huruf-besar) lg:leading-[0.94] lg:tracking-[-0.025em]">
          {judul}
        </h2>
        <p className="mt-2 max-w-sm lg:mt-6">{pesan}</p>
      </div>
    </section>
  );
}
