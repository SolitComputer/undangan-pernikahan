import { gambarRonce } from "@/lib/melati";
import { warna } from "@/tema/warna";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(gambarRonce).map((berkas) => ({ berkas }));
}

/** Gambar ronce dibuat saat build, supaya warnanya selalu mengikuti tema. */
export async function GET(
  _permintaan: Request,
  { params }: { params: Promise<{ berkas: string }> },
) {
  const { berkas } = await params;
  return new Response(gambarRonce[berkas](warna), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
