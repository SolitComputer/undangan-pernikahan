import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { undangan } from "@/data/undangan";
import { svgRangkaian } from "@/lib/melati";
import { tanggalPanjang, urutAcara } from "@/lib/waktu";
import { warna } from "@/tema/warna";

export const dynamic = "force-static";

const uri = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const muatFont = (berkas: string) =>
  readFile(join(process.cwd(), "src/assets/font", berkas));

/** Posisi x, panjang, skala. Memendek ke kiri, seperti di sampul. */
const helai = [
  [700, 110, 0.85],
  [778, 185, 0.95],
  [860, 145, 0.88],
  [940, 275, 1],
  [1022, 215, 0.92],
  [1100, 400, 1.1],
] as const;

/** Gambar pratinjau 1200x630 untuk WhatsApp, dibuat saat build dari data. */
export async function GET() {
  const [satu, dua] = undangan.mempelai.pasangan;
  const acara = urutAcara(undangan.acara.daftar, undangan.zonaWaktu)[0];
  const ronce = uri(svgRangkaian(warna, 1200, 630, helai));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 0 64px 72px",
          background: warna.malam,
          color: warna.melati,
          fontFamily: "Isi",
          fontSize: 34,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={ronce}
          width={1200}
          height={630}
          style={{ position: "absolute", left: 0, top: 0 }}
        />
        <div style={{ color: warna.merahMuda }}>{undangan.sampul.pengantar}</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Judul",
            fontSize: 148,
            lineHeight: 1,
            margin: "14px 0 30px",
          }}
        >
          <div>{satu.panggilan}</div>
          <div style={{ display: "flex" }}>
            <span style={{ color: warna.merahMuda, marginRight: 32 }}>&amp;</span>
            <span>{dua.panggilan}</span>
          </div>
        </div>
        {acara && <div>{tanggalPanjang(acara, undangan.zonaWaktu)}</div>}
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Judul", data: await muatFont("Gloock-Regular.ttf") },
        { name: "Isi", data: await muatFont("Figtree-Medium.ttf") },
      ],
    },
  );
}
