"use client";

import { useSyncExternalStore } from "react";

const PANJANG_MAKSIMAL = 60;

/** Membaca ?to= dan merapikannya menjadi teks biasa. */
export function bacaNamaTamu(pencarian: string): string {
  const mentah = new URLSearchParams(pencarian).get("to") ?? "";
  const rapi = mentah
    .replace(/[\p{Cc}\p{Cf}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return Array.from(rapi).slice(0, PANJANG_MAKSIMAL).join("").trim();
}

const langganan = (beritahu: () => void) => {
  addEventListener("popstate", beritahu);
  return () => removeEventListener("popstate", beritahu);
};

/**
 * Nama tamu dari link. Saat prerender dan hydration nilainya "", lalu React
 * menggantinya di browser, jadi HTML server dan client selalu cocok.
 */
export function useNamaTamu(): string {
  return useSyncExternalStore(
    langganan,
    () => bacaNamaTamu(location.search),
    () => "",
  );
}
