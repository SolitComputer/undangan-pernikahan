/** Dipasang di elemen yang gambarnya boleh diganti menjadi bitmap. */
export const gambarRonceIsi = (berkas: string) => ({
  "data-ronce": berkas,
  style: { backgroundImage: `url(/ronce/${berkas})` },
});

const jeda = () => new Promise((r) => setTimeout(r, 30));

async function muat(alamat: string): Promise<HTMLImageElement> {
  const gambar = new Image();
  gambar.src = alamat;
  await gambar.decode();
  return gambar;
}

/**
 * Menggambar ronce dan bunga di halaman isi menjadi bitmap, satu kali saja.
 * Tanpa ini, browser menggambar ulang ratusan bentuk vektor setiap kali layar
 * bergeser, dan scroll tersendat di HP murah. Dikerjakan satu per satu selagi
 * tamu masih di sampul. Kalau gagal, gambar vektornya tetap dipakai.
 */
export async function siapkanBitmap(panggung: HTMLElement): Promise<void> {
  const kelompok = new Map<string, HTMLElement[]>();
  for (const el of panggung.querySelectorAll<HTMLElement>("[data-ronce]")) {
    const berkas = el.dataset.ronce ?? "";
    kelompok.set(berkas, [...(kelompok.get(berkas) ?? []), el]);
  }
  for (const [berkas, daftar] of kelompok) {
    const terlebar = daftar.reduce((a, b) => (b.offsetWidth > a.offsetWidth ? b : a));
    const skala = Math.min(devicePixelRatio, 2.5);
    const kanvas = document.createElement("canvas");
    kanvas.width = Math.round(terlebar.offsetWidth * skala);
    if (!kanvas.width) continue;
    const vektor = await muat(`/ronce/${berkas}`);
    // Dari perbandingan gambarnya, karena kotaknya boleh lebih pendek.
    kanvas.height = Math.round((kanvas.width * vektor.naturalHeight) / vektor.naturalWidth);
    kanvas.getContext("2d")?.drawImage(vektor, 0, 0, kanvas.width, kanvas.height);
    const blob = await new Promise<Blob | null>((r) => kanvas.toBlob(r));
    if (!blob) continue;
    const alamat = URL.createObjectURL(blob);
    await muat(alamat);
    for (const el of daftar) el.style.backgroundImage = `url(${alamat})`;
    await jeda();
  }
}
