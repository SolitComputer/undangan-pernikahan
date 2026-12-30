import { Galeri } from "@/components/Galeri";
import { undangan } from "@/data/undangan";
import { Bagian } from "./Bagian";

export function GaleriBagian() {
  const { judul, foto } = undangan.galeri;
  return (
    <Bagian id="galeri" judul={judul} langit={2}>
      <Galeri foto={foto} />
    </Bagian>
  );
}
