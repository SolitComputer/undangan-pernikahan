import { existsSync } from "node:fs";
import { join } from "node:path";
import { preload } from "react-dom";
import { AcaraBagian } from "@/components/bagian/AcaraBagian";
import { CeritaBagian } from "@/components/bagian/CeritaBagian";
import { GaleriBagian } from "@/components/bagian/GaleriBagian";
import { KadoBagian } from "@/components/bagian/KadoBagian";
import { KonfirmasiBagian } from "@/components/bagian/KonfirmasiBagian";
import { MempelaiBagian } from "@/components/bagian/MempelaiBagian";
import { PenutupBagian } from "@/components/bagian/PenutupBagian";
import { UcapanBagian } from "@/components/bagian/UcapanBagian";
import { Panggung } from "@/components/Panggung";
import { RonceUtama } from "@/components/ronce/RonceUtama";
import { Sampul } from "@/components/Sampul";
import type { NamaBagian } from "@/data/tipe";
import { undangan } from "@/data/undangan";
import { bagianTampil } from "@/lib/bagian";
import { berkasRuas } from "@/lib/melati";

/** Dicek saat build. Tanpa berkasnya, tombol musik tidak dibuat sama sekali. */
function alamatMusik(): string | null {
  const { src } = undangan.musik;
  return src && existsSync(join(process.cwd(), "public", src)) ? src : null;
}

const urutan: [NamaBagian, () => React.ReactNode][] = [
  ["mempelai", MempelaiBagian],
  ["acara", AcaraBagian],
  ["cerita", CeritaBagian],
  ["galeri", GaleriBagian],
  ["konfirmasi", KonfirmasiBagian],
  ["ucapan", UcapanBagian],
  ["kado", KadoBagian],
  ["penutup", PenutupBagian],
];

export default function Halaman() {
  for (const berkas of [...berkasRuas, "ujung.svg"])
    preload(`/ronce/${berkas}`, { as: "image" });

  return (
    <Panggung
      sampul={<Sampul />}
      ronce={<RonceUtama />}
      musik={alamatMusik()}
    >
      {urutan.map(
        ([nama, Isi]) => bagianTampil(undangan, nama) && <Isi key={nama} />,
      )}
      {undangan.footer && (
        <footer className="pr-(--lajur-ronce) pb-10 pl-(--tepi) relative text-base">
          <p className="max-w-xs">{undangan.footer}</p>
        </footer>
      )}
    </Panggung>
  );
}
