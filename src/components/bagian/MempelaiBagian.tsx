import Image from "next/image";
import type { CSSProperties } from "react";
import { gambarRonceIsi } from "@/components/ronce/bitmap";
import type { Mempelai } from "@/data/tipe";
import { undangan } from "@/data/undangan";
import { barisNama, lebarKata } from "@/lib/huruf";
import { LENGKUNG } from "@/lib/melati";
import { kelasBagian } from "./Bagian";

function Orang({ orang, urutan }: { orang: Mempelai; urutan: 0 | 1 }) {
  const kanan = urutan === 1;
  return (
    <div className={kanan ? "flex flex-col items-end pr-2 text-right" : ""}>
      {orang.foto && (
        <Image
          src={orang.foto.src}
          alt={orang.foto.alt}
          width={orang.foto.lebar}
          height={orang.foto.tinggi}
          className="mb-6 aspect-4/5 w-full max-w-64 object-cover"
        />
      )}
      <h2 className={`flex flex-col ${kanan ? "items-end" : "items-start"}`}>
        <span className="nama-isi lg:hidden" data-nama-tujuan={urutan}>
          {barisNama(orang.panggilan)}
        </span>
        <span className="mt-4 font-judul text-2xl leading-tight text-balance wrap-anywhere lg:mt-0 lg:text-[3.25rem] lg:leading-[0.98] lg:tracking-[-0.025em]">
          {orang.namaLengkap}
        </span>
      </h2>
      {orang.orangTua && (
        <p className="mt-2 max-w-64 leading-normal text-balance">
          <span className="text-(--aksen)">{orang.keterangan}</span>{" "}
          {orang.orangTua}
        </p>
      )}
    </div>
  );
}

export function MempelaiBagian() {
  const { pembuka, kutipan, pasangan } = undangan.mempelai;
  const [satu, dua] = pasangan;
  const lebar = Math.max(lebarKata(satu.panggilan), lebarKata(dua.panggilan));
  const gaya: CSSProperties & Record<"--lebar-nama" | "--rasio", string> = {
    "--lebar-nama": lebar.toFixed(2),
    "--rasio": `${LENGKUNG.lebar} / ${LENGKUNG.bawah}`,
  };
  return (
    <section
      id="mempelai"
      aria-label="Mempelai"
      data-langit={0}
      className={`${kelasBagian} flex min-h-svh flex-col justify-center pt-20!`}
      style={gaya}
    >
      <div className="max-w-140">
        {kutipan.teks && (
          <figure className="mb-20 max-w-md">
            <blockquote className="font-judul text-2xl leading-snug">
              {kutipan.teks}
            </blockquote>
            {kutipan.sumber && (
              <figcaption className="mt-3 text-(--aksen)">{kutipan.sumber}</figcaption>
            )}
          </figure>
        )}
        <Orang orang={satu} urutan={0} />
        <div className="lengkung" aria-hidden="true" {...gambarRonceIsi("lengkung.svg")} />
        <Orang orang={dua} urutan={1} />
        <p className="mt-20 max-w-sm">{pembuka}</p>
      </div>
    </section>
  );
}
