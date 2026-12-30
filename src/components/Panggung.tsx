"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Langit } from "./Langit";
import { siapkanBitmap } from "./ronce/bitmap";
import { TombolMusik } from "./TombolMusik";

interface IsiPanggung {
  terbuka: boolean;
  buka: () => void;
}

const KonteksPanggung = createContext<IsiPanggung>({
  terbuka: false,
  buka: () => {},
});

export const usePanggung = (): IsiPanggung => useContext(KonteksPanggung);

const gerakDikurangi = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Menghitung jarak dari nama di sampul ke nama yang sama di halaman isi, lalu
 * menitipkannya sebagai CSS variable. Geraknya sendiri ada di globals.css.
 */
function arahkanNama(panggung: HTMLElement) {
  for (const asal of panggung.querySelectorAll<HTMLElement>("[data-nama-asal]")) {
    const tujuan = panggung.querySelector<HTMLElement>(
      `[data-nama-tujuan="${asal.dataset.namaAsal}"]`,
    );
    if (!tujuan) continue;
    const a = asal.getBoundingClientRect();
    const b = tujuan.getBoundingClientRect();
    const skala =
      parseFloat(getComputedStyle(tujuan).fontSize) /
      parseFloat(getComputedStyle(asal).fontSize);
    asal.style.setProperty("--dx", `${b.left - a.left}px`);
    asal.style.setProperty("--dy", `${b.top - a.top}px`);
    asal.style.setProperty("--ds", String(skala));
  }
}

interface Props {
  sampul: ReactNode;
  ronce: ReactNode;
  /** null kalau berkas musik belum ada */
  musik: string | null;
  children: ReactNode;
}

/** Mengatur keadaan tertutup dan terbuka, fokus, serta pemutaran musik. */
export function Panggung({ sampul, ronce, musik, children }: Props) {
  const [terbuka, setTerbuka] = useState(false);
  const panggung = useRef<HTMLDivElement>(null);
  const isi = useRef<HTMLElement>(null);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (panggung.current) siapkanBitmap(panggung.current).catch(() => {});
  }, []);

  useEffect(() => {
    if (gerakDikurangi()) return;
    // Browser suka mengembalikan posisi scroll lama saat dimuat ulang.
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
  }, []);

  const buka = useCallback(() => {
    if (panggung.current && !gerakDikurangi() && innerWidth < 1024)
      arahkanNama(panggung.current);
    setTerbuka(true);
    // Harus dipanggil langsung di dalam ketukan supaya diizinkan browser.
    audio.current?.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (!terbuka) return;
    isi.current?.focus({ preventScroll: true });
    if (gerakDikurangi() && innerWidth < 1024) isi.current?.scrollIntoView();
  }, [terbuka]);

  const nilai = useMemo(() => ({ terbuka, buka }), [terbuka, buka]);

  return (
    <KonteksPanggung value={nilai}>
      <div ref={panggung} className="panggung relative" data-terbuka={terbuka}>
        <Langit />
        {sampul}
        <main ref={isi} tabIndex={-1} className="isi relative outline-none">
          {children}
        </main>
        {ronce}
        {musik && <TombolMusik ref={audio} src={musik} tampil={terbuka} />}
      </div>
    </KonteksPanggung>
  );
}
