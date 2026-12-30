import { HitungMundur } from "@/components/HitungMundur";
import { kelasTautan, kelasTombolMarun } from "@/components/gaya";
import type { Acara } from "@/data/tipe";
import { undangan } from "@/data/undangan";
import { berkasKalender } from "@/lib/kalender";
import {
  bagianTanggal,
  jamAcara,
  saatMulai,
  saatSelesai,
  urutAcara,
} from "@/lib/waktu";
import { Bagian } from "./Bagian";

/** Mengelompokkan acara berurutan yang kuncinya sama. */
function kelompok(daftar: Acara[], kunci: (a: Acara) => string): Acara[][] {
  const hasil: Acara[][] = [];
  for (const a of daftar) {
    const akhir = hasil[hasil.length - 1];
    if (akhir && kunci(akhir[0]) === kunci(a)) akhir.push(a);
    else hasil.push([a]);
  }
  return hasil;
}

function Tempat({ acara }: { acara: Acara[] }) {
  const { tempat, alamat, petaUrl } = acara[0];
  return (
    <div className="mt-8">
      <p className="font-semibold">{tempat}</p>
      <p>{alamat}</p>
      {petaUrl && (
        <a
          href={petaUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Buka peta ${acara.map((a) => a.label).join(" dan ")}`}
          className={`${kelasTombolMarun} mt-5 w-full`}
        >
          Buka peta
        </a>
      )}
    </div>
  );
}

/** Satu kartu undangan cetak untuk semua acara di hari yang sama. */
function Kartu({ daftar }: { daftar: Acara[] }) {
  const zona = undangan.zonaWaktu;
  const tgl = bagianTanggal(daftar[0], zona);
  return (
    <article className="kartu">
      <div className="kertas">
        <p className="text-center leading-tight">
          <span className="block text-xl">{tgl.hari}</span>
          <span className="tanggal-besar">{tgl.tanggal}</span>
          <span className="block font-judul text-3xl">{tgl.bulan}</span>
        </p>
        {kelompok(daftar, (a) => `${a.tempat}|${a.alamat}|${a.petaUrl}`).map((acara) => (
          <div key={acara[0].id} className="mt-10">
            {acara.map((a) => (
              <div key={a.id} className="border-t border-marun/25 py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-judul text-2xl leading-tight">{a.label}</h3>
                  <p className="font-semibold">{jamAcara(a, zona)}</p>
                </div>
                <a
                  href={`/kalender/${berkasKalender(a)}`}
                  aria-label={`Simpan ke kalender: ${a.label}`}
                  className={kelasTautan}
                >
                  Simpan ke kalender
                </a>
              </div>
            ))}
            <Tempat acara={acara} />
          </div>
        ))}
      </div>
    </article>
  );
}

export function AcaraBagian() {
  const { judul, daftar, hitungMundur } = undangan.acara;
  const zona = undangan.zonaWaktu;
  const acara = urutAcara(daftar, zona);
  const akhir = Math.max(...acara.map((a) => saatSelesai(a, zona).getTime()));
  return (
    <Bagian id="acara" judul={judul} langit={1}>
      <div className="grid gap-12">
        {kelompok(acara, (a) => a.tanggal).map((hari) => (
          <Kartu key={hari[0].tanggal} daftar={hari} />
        ))}
      </div>
      {hitungMundur.tampil && (
        <HitungMundur
          mulai={saatMulai(acara[0], zona).getTime()}
          selesai={akhir}
          saatBerlangsung={hitungMundur.saatBerlangsung}
          setelahSelesai={hitungMundur.setelahSelesai}
        />
      )}
    </Bagian>
  );
}
