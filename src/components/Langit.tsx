"use client";

import { useEffect, useRef } from "react";

const jepit = (x: number) => Math.min(Math.max(x, 0), 1);

/** Lapisan yang bening atau sudah tertutup penuh dilepas dari layar. */
function atur(lapisan: HTMLElement, nilai: number, tertutup = false) {
  lapisan.style.opacity = nilai.toFixed(3);
  lapisan.style.visibility = nilai === 0 || tertutup ? "hidden" : "visible";
}

/**
 * Di antara dua nilai ini, teks terang maupun gelap sama-sama sulit dibaca.
 * Lapisan fajar melompatinya, tepat saat warna teks berganti.
 */
const RAWAN = [0.29, 0.38] as const;

/**
 * Langit malam menuju pagi. Lima lapisan warna diam di belakang halaman, yang
 * berubah hanya opacity-nya. Bagian halaman menandai waktunya dengan
 * data-langit: 0 malam, 1 marun, 2 mawar, 3 fajar.
 */
export function Langit() {
  const wadah = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wadah.current;
    const panggung = el?.closest<HTMLElement>(".panggung");
    if (!el || !panggung) return;
    const [bulan, marun, mawar, fajar, cahaya] = [...el.children] as HTMLElement[];
    let titik: { y: number; nilai: number }[] = [];
    let bingkai = 0;

    const isi = panggung.querySelector(".isi") ?? panggung;
    let terakhir = -1;

    const ukur = () => {
      const layar = innerHeight;
      terakhir = -1;
      titik = [{ y: 0, nilai: 0 }];
      for (const b of panggung.querySelectorAll<HTMLElement>("[data-langit]")) {
        const nilai = Number(b.dataset.langit);
        const atas = b.getBoundingClientRect().top + scrollY;
        const awal = titik[titik.length - 1];
        if (nilai === 3) {
          // Fajar menyingsing hanya saat penutup mulai masuk layar.
          // Selalu tuntas sebelum ujung halaman, sependek apa pun penutupnya.
          const ujung = isi.getBoundingClientRect().bottom + scrollY - layar * 1.08;
          const penuh = Math.min(atas - layar * 0.12, ujung);
          titik.push({ y: Math.max(penuh - layar * 0.83, awal.y + 1), nilai: Math.max(awal.nilai, 2) });
          titik.push({ y: Math.max(penuh, awal.y + 2), nilai: 3 });
        } else {
          titik.push({ y: Math.max(atas - layar * 0.3, awal.y + 1), nilai });
        }
      }
    };
    const gambar = () => {
      bingkai = 0;
      const y = scrollY;
      let i = titik.findIndex((t) => t.y > y);
      if (i < 0) i = titik.length;
      const a = titik[Math.max(i - 1, 0)];
      const b = titik[Math.min(i, titik.length - 1)];
      const w = b.y > a.y ? a.nilai + ((b.nilai - a.nilai) * (y - a.y)) / (b.y - a.y) : a.nilai;

      if (w === terakhir) return;
      terakhir = w;

      let f = jepit(w - 2);
      if (f > RAWAN[0] && f < RAWAN[1]) f = f < (RAWAN[0] + RAWAN[1]) / 2 ? RAWAN[0] : RAWAN[1];
      atur(bulan, 1, w >= 1);
      atur(marun, jepit(w), w >= 2);
      atur(mawar, jepit(w - 1), f >= 1);
      atur(fajar, f);
      atur(cahaya, jepit((f - 0.5) / 0.5));

      const fase = f >= RAWAN[1] ? "pagi" : f > 0 ? "subuh" : w > 1.4 ? "mawar" : "malam";
      if (panggung.dataset.fase !== fase) panggung.dataset.fase = fase;
    };
    const minta = () => {
      if (!bingkai) bingkai = requestAnimationFrame(gambar);
    };

    const saatUkuran = () => {
      ukur();
      minta();
    };

    const pengamat = new ResizeObserver(saatUkuran);
    pengamat.observe(isi);
    addEventListener("scroll", minta, { passive: true });
    addEventListener("resize", saatUkuran);
    return () => {
      cancelAnimationFrame(bingkai);
      pengamat.disconnect();
      removeEventListener("scroll", minta);
      removeEventListener("resize", saatUkuran);
    };
  }, []);

  return (
    <div ref={wadah} className="langit" aria-hidden="true">
      <div className="langit-bulan" />
      <div className="invisible bg-marun opacity-0" />
      <div className="invisible bg-mawar opacity-0" />
      <div className="invisible bg-fajar opacity-0" />
      <div className="langit-cahaya invisible opacity-0" />
    </div>
  );
}
