"use client";

import { useEffect, useRef, useState } from "react";
import { gambarRonceIsi } from "./bitmap";

const LAPIS = ["kuncup", "mekar-luar", "mekar-tengah", "mekar-dalam"];

function Lapis() {
  return LAPIS.map((nama) => (
    <span key={nama} className={`lapis ${nama}`} {...gambarRonceIsi(`${nama}.svg`)} />
  ));
}

/** Kuncup yang langsung mekar begitu dipasang. Tanda berhasil terkirim. */
export function BungaMekar({ className = "" }: { className?: string }) {
  return (
    <span className={`mekar ${className}`} data-mekar="true" aria-hidden="true">
      <Lapis />
    </span>
  );
}

/** Kuncup yang mekar sekali, saat cukup jauh masuk layar. */
export function KuncupMekar({ className = "" }: { className?: string }) {
  const wadah = useRef<HTMLSpanElement>(null);
  const [mekar, setMekar] = useState(false);

  useEffect(() => {
    const el = wadah.current;
    if (!el) return;
    const pengamat = new IntersectionObserver(
      ([masukan]) => {
        if (!masukan.isIntersecting) return;
        setMekar(true);
        pengamat.disconnect();
      },
      { rootMargin: "0px 0px -26% 0px" },
    );
    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, []);

  return (
    <span ref={wadah} className={`mekar ${className}`} data-mekar={mekar} aria-hidden="true">
      <Lapis />
    </span>
  );
}
