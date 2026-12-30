import type { CSSProperties } from "react";
import { undangan } from "@/data/undangan";
import { barisNama, lebarKata } from "@/lib/huruf";
import { tanggalPanjang, urutAcara } from "@/lib/waktu";
import { NamaTamu } from "./NamaTamu";
import { LapisHelai, type DataHelai } from "./ronce/Helai";
import { TombolBuka } from "./TombolBuka";

/** Helai di atas nama. Panjangnya persen dari ruang yang tersisa di sana. */
const atasBelakang: DataHelai[] = [
  { x: 9, p: 82, skala: 0.4 },
  { x: 21, p: 64, skala: 0.36 },
  { x: 36, p: 94, skala: 0.42 },
  { x: 50, p: 74, skala: 0.36, layar: "sempit" },
  { x: 64, p: 100, skala: 0.42, layar: "sempit" },
  { x: 77, p: 84, skala: 0.38, layar: "sempit" },
  { x: 49, p: 70, skala: 0.38, layar: "lebar" },
  { x: 57, p: 100, skala: 0.44, layar: "lebar" },
];

const atasTengah: DataHelai[] = [
  { x: 25, p: 66, skala: 0.66, layar: "sempit" },
  { x: 41, p: 48, skala: 0.72, layar: "sempit" },
  { x: 57, p: 82, skala: 0.68, layar: "sempit" },
  { x: 73, p: 58, skala: 0.74, layar: "sempit" },
];

const atasDepan: DataHelai[] = [
  { x: -3, p: 72, skala: 1.65, layar: "sempit" },
  { x: 0, p: 88, skala: 2.3, layar: "lebar" },
];

/** Helai di kanan nama, hanya di laptop. Panjangnya persen tinggi layar. */
const sisiBelakang: DataHelai[] = [
  { x: 64, p: 60, skala: 0.42, layar: "lebar" },
  { x: 71, p: 52, skala: 0.4, layar: "lebar" },
  { x: 77, p: 49, skala: 0.38, layar: "lebar" },
  { x: 86, p: 70, skala: 0.44, layar: "lebar" },
  { x: 94, p: 58, skala: 0.4, layar: "lebar" },
];

const sisiTengah: DataHelai[] = [
  { x: 67.5, p: 46, skala: 1.02, layar: "lebar" },
  { x: 74.5, p: 36, skala: 0.94, layar: "lebar" },
  { x: 81.5, p: 58, skala: 1.05, layar: "lebar" },
  { x: 89, p: 48, skala: 0.98, layar: "lebar" },
];

const sisiDepan: DataHelai[] = [{ x: 99, p: 78, skala: 2.5, layar: "lebar" }];

export function Sampul() {
  const { sampul, mempelai, acara, zonaWaktu } = undangan;
  const [satu, dua] = mempelai.pasangan;
  const acaraPertama = urutAcara(acara.daftar, zonaWaktu)[0];
  // Baris kedua menjorok, jadi ikut dihitung sebagai lebar.
  const lebar = Math.max(
    lebarKata(satu.panggilan),
    lebarKata(dua.panggilan) + 0.22,
  );
  const gaya: CSSProperties & Record<"--lebar-nama" | "--baris-nama", string | number> = {
    "--lebar-nama": lebar.toFixed(2),
    "--baris-nama": `${barisNama(satu.panggilan)}\n${barisNama(dua.panggilan)}`.split("\n").length,
  };

  return (
    <>
      <LapisHelai lapis="belakang" daftar={sisiBelakang} />
      <LapisHelai lapis="tengah" daftar={sisiTengah} />
      <header className="sampul">
        <div className="sampul-isi">
          <div className="ruang-tirai">
            <LapisHelai lapis="belakang" daftar={atasBelakang} />
            <LapisHelai lapis="tengah" daftar={atasTengah} />
            <LapisHelai lapis="depan" daftar={atasDepan} />
          </div>
          <h1 className="nama-besar" style={gaya}>
            <span className="nama-kata" data-nama-asal="0">
              {barisNama(satu.panggilan)}
            </span>
            <span className="nama-dan">&amp;</span>
            <span className="nama-kata nama-kedua" data-nama-asal="1">
              {barisNama(dua.panggilan)}
            </span>
          </h1>
          <div className="sampul-teks">
            <p>
              {sampul.pengantar}
              {acaraPertama && (
                <span className="block">{tanggalPanjang(acaraPertama, zonaWaktu)}</span>
              )}
            </p>
            <p className="sampul-tamu">
              <span className="text-(--aksen)">{sampul.sapaanTamu}</span>
              <span className="block max-w-md text-xl leading-snug font-semibold wrap-anywhere">
                <NamaTamu bawaan={sampul.tamuBawaan} />
              </span>
            </p>
            <TombolBuka />
          </div>
        </div>
      </header>
      <LapisHelai lapis="depan" daftar={sisiDepan} />
    </>
  );
}
