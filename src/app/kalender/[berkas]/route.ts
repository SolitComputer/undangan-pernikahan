import { undangan } from "@/data/undangan";
import { berkasKalender, isiKalender } from "@/lib/kalender";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  const daftar = undangan.acara.daftar.map((acara) => ({
    berkas: berkasKalender(acara),
  }));
  // Static export menolak daftar kosong, jadi sediakan satu berkas pengganti.
  return daftar.length > 0 ? daftar : [{ berkas: "kosong.txt" }];
}

export async function GET(
  _permintaan: Request,
  { params }: { params: Promise<{ berkas: string }> },
) {
  const { berkas } = await params;
  const acara = undangan.acara.daftar.find((a) => berkasKalender(a) === berkas);
  if (!acara) return new Response("Belum ada acara.\n");
  return new Response(isiKalender(undangan, acara), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
