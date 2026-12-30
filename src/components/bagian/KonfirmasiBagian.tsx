import { FormKonfirmasi } from "@/components/FormKonfirmasi";
import { undangan } from "@/data/undangan";
import { Bagian } from "./Bagian";

export function KonfirmasiBagian() {
  const { judul, pengantar, nomorWhatsapp, maksimalTamu } = undangan.konfirmasi;
  const [satu, dua] = undangan.mempelai.pasangan;
  return (
    <Bagian id="konfirmasi" judul={judul} pengantar={pengantar}>
      <FormKonfirmasi
        nomor={nomorWhatsapp}
        maksimalTamu={maksimalTamu}
        pasangan={`${satu.panggilan} & ${dua.panggilan}`}
      />
    </Bagian>
  );
}
