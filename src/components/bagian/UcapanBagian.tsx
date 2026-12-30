import { KotakUcapan } from "@/components/KotakUcapan";
import { undangan } from "@/data/undangan";
import { Bagian } from "./Bagian";

export function UcapanBagian() {
  const { judul, pengantar, contoh } = undangan.ucapan;
  return (
    <Bagian id="ucapan" judul={judul} pengantar={pengantar}>
      <KotakUcapan contoh={contoh} />
    </Bagian>
  );
}
