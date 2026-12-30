"use client";

import { useEffect, useState, type RefObject } from "react";

interface Props {
  ref: RefObject<HTMLAudioElement | null>;
  src: string;
  tampil: boolean;
}

export function TombolMusik({ ref, src, tampil }: Props) {
  const [berputar, setBerputar] = useState(false);
  const [gagal, setGagal] = useState(false);

  // Musik berhenti saat tamu pindah aplikasi, dan lanjut saat kembali.
  useEffect(() => {
    let lanjutkan = false;
    const saatBerubah = () => {
      const audio = ref.current;
      if (!audio) return;
      if (document.hidden) {
        lanjutkan = !audio.paused;
        audio.pause();
      } else if (lanjutkan) {
        audio.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", saatBerubah);
    return () => document.removeEventListener("visibilitychange", saatBerubah);
  }, [ref]);

  const alih = () => {
    const audio = ref.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setGagal(true));
    else audio.pause();
  };

  return (
    <>
      <audio
        ref={ref}
        src={src}
        loop
        preload="none"
        onPlay={() => setBerputar(true)}
        onPause={() => setBerputar(false)}
        onError={() => setGagal(true)}
      />
      {tampil && !gagal && (
        <button
          type="button"
          onClick={alih}
          aria-label={berputar ? "Jeda musik" : "Putar musik"}
          className="tekan fixed right-4 bottom-4 z-50 grid size-12 place-items-center rounded-full bg-melati text-marun shadow-[0_3px_12px_rgb(31_4_13/0.4)]"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
            {berputar ? (
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            ) : (
              <path d="M7 4.2v15.6a.8.8 0 0 0 1.2.7l12.3-7.8a.8.8 0 0 0 0-1.4L8.2 3.5a.8.8 0 0 0-1.2.7z" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
