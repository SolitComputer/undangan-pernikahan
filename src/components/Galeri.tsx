"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { FotoGaleri } from "@/data/tipe";

const kelasIkon =
  "tekan grid size-12 shrink-0 place-items-center rounded-full border border-melati/60 text-melati";

function Ikon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** Ukuran bergantian supaya tidak pernah terasa seperti grid rata. */
function susun(foto: FotoGaleri[]): string[] {
  let penuh = 0;
  let tegak = 0;
  return foto.map((f) =>
    f.penuh ? `galeri-penuh-${(penuh++ % 2) + 1}` : `galeri-tegak-${(tegak++ % 4) + 1}`,
  );
}

export function Galeri({ foto }: { foto: FotoGaleri[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [indeks, setIndeks] = useState<number | null>(null);
  const aktif = indeks === null ? null : foto[indeks];

  const susunan = susun(foto);

  const buka = (i: number) => {
    setIndeks(i);
    dialog.current?.showModal();
  };
  const geser = (arah: number) =>
    setIndeks((i) => (i === null ? i : (i + arah + foto.length) % foto.length));
  const tutup = () => dialog.current?.close();

  const saatTombol = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") geser(1);
    if (e.key === "ArrowLeft") geser(-1);
  };
  const saatKlikLatar = (e: MouseEvent) => {
    if (!(e.target instanceof Element)) return;
    if (!e.target.closest("button, img")) tutup();
  };

  return (
    <>
      <ul className="galeri">
        {foto.map((f, i) => (
          <li key={f.src} className={susunan[i]}>
            <button
              type="button"
              onClick={() => buka(i)}
              aria-label={`Perbesar foto: ${f.keterangan}`}
              className="tekan block w-full cursor-zoom-in"
            >
              <Image
                src={f.src}
                alt={f.alt}
                width={f.lebar}
                height={f.tinggi}
                className="galeri-foto"
              />
            </button>
            <p className="mt-3 leading-snug">{f.keterangan}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Foto diperbesar"
        onClose={() => setIndeks(null)}
        onKeyDown={saatTombol}
        onClick={saatKlikLatar}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-4 text-melati"
      >
        {aktif && indeks !== null && (
          <div className="mx-auto flex h-full max-w-5xl flex-col">
            <div className="flex justify-end">
              <button type="button" onClick={tutup} aria-label="Tutup" className={kelasIkon}>
                <Ikon d="M6 6l12 12M18 6L6 18" />
              </button>
            </div>
            <div className="flex min-h-0 grow items-center justify-center py-4">
              <Image
                key={aktif.src}
                src={aktif.src}
                alt={aktif.alt}
                width={aktif.lebar}
                height={aktif.tinggi}
                className="max-h-full w-auto max-w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" onClick={() => geser(-1)} aria-label="Foto sebelumnya" className={kelasIkon}>
                <Ikon d="M15 5l-7 7 7 7" />
              </button>
              <p aria-live="polite" className="text-center">
                {aktif.keterangan}
                <span className="block text-merah-muda">
                  {indeks + 1} dari {foto.length}
                </span>
              </p>
              <button type="button" onClick={() => geser(1)} aria-label="Foto berikutnya" className={kelasIkon}>
                <Ikon d="M9 5l7 7-7 7" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
