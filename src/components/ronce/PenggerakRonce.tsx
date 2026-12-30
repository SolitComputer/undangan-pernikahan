"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePanggung } from "@/components/Panggung";

/**
 * Memanjangkan ronce mengikuti scroll. Jendela naik, isinya turun dengan jarak
 * sama. Transform dipasang langsung, bukan lewat CSS variable, supaya browser
 * tidak menghitung ulang gaya semua ruas di setiap frame.
 * Untaian berhenti tepat di elemen [data-ujung-ronce] pada bagian penutup.
 */
export function PenggerakRonce({ children }: { children: ReactNode }) {
  const wadah = useRef<HTMLDivElement>(null);
  const { terbuka } = usePanggung();

  useEffect(() => {
    const el = wadah.current;
    const panggung = el?.closest<HTMLElement>(".panggung");
    if (!el || !panggung) return;
    const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!terbuka && !diam) return;

    const [klip, ujung] = [...el.children] as HTMLElement[];
    const isi = klip.firstElementChild as HTMLElement;
    const sambungan = document.querySelector("[data-ujung-ronce]");
    let akhir = 0;
    let tinggi = 0;
    let layar = innerHeight;
    let turun = layar * 0.74;
    let kini = layar * 0.6;
    let bingkai = 0;
    let waktu = 0;

    const ukur = () => {
      layar = innerHeight;
      tinggi = el.offsetHeight;
      // Kuncup terbawah ada di 76% tinggi gambar ujung. Di layar pendek ia
      // berhenti 32px di atas tombol musik (64px dari bawah layar).
      turun = Math.min(layar * 0.74, layar - 64 - 32 - ujung.offsetHeight * 0.76);
      akhir = sambungan
        ? sambungan.getBoundingClientRect().top + scrollY
        : tinggi - layar * 0.28;
    };
    const pasang = () => {
      const p = Math.round(kini * 10) / 10;
      klip.style.transform = `translate3d(0,${p - tinggi}px,0)`;
      isi.style.transform = `translate3d(0,${tinggi - p}px,0)`;
      ujung.style.transform = `translate3d(0,${p}px,0)`;
      const sampai = sambungan !== null && kini >= akhir - 1;
      if ((panggung.dataset.ronceSampai === "true") !== sampai)
        panggung.dataset.ronceSampai = String(sampai);
    };
    const langkah = (saat: number) => {
      const jeda = Math.min(saat - waktu, 200);
      waktu = saat;
      const tuju = Math.min(scrollY + turun, akhir);
      // Saat scroll cepat, ujung ronce tidak boleh tertinggal lebih dari
      // setengah layar.
      const batas = layar * 0.5;
      kini = Math.min(Math.max(kini, tuju - batas), tuju + batas);
      // Mendekat dengan laju yang sama di layar 60Hz maupun 120Hz.
      kini += (tuju - kini) * (1 - Math.exp(-jeda / 130));
      const selesai = Math.abs(tuju - kini) < 0.5;
      if (selesai) kini = tuju;
      pasang();
      bingkai = selesai ? 0 : requestAnimationFrame(langkah);
    };
    const mulai = () => {
      if (bingkai || diam) return;
      waktu = performance.now();
      bingkai = requestAnimationFrame(langkah);
    };

    const pengamat = new ResizeObserver(() => {
      ukur();
      if (diam) {
        // Tanpa gerak: untaian langsung utuh sampai penutup.
        kini = akhir;
        pasang();
      } else mulai();
    });
    pengamat.observe(el);
    addEventListener("scroll", mulai, { passive: true });
    return () => {
      cancelAnimationFrame(bingkai);
      pengamat.disconnect();
      removeEventListener("scroll", mulai);
    };
  }, [terbuka]);

  return (
    <div ref={wadah} className="ronce-utama" aria-hidden="true">
      {children}
    </div>
  );
}
