"use client";

import { useEffect, useState } from "react";
import { kelasTautan } from "./gaya";

async function salin(teks: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(teks);
    return true;
  } catch {
    // Cadangan untuk halaman http dan browser di dalam aplikasi.
    const area = document.createElement("textarea");
    area.value = teks;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const berhasil = document.execCommand("copy");
    area.remove();
    return berhasil;
  }
}

export function TombolSalin({ teks, label }: { teks: string; label: string }) {
  const [hasil, setHasil] = useState<"" | "Tersalin" | "Gagal menyalin">("");

  useEffect(() => {
    if (!hasil) return;
    const id = setTimeout(() => setHasil(""), 2500);
    return () => clearTimeout(id);
  }, [hasil]);

  return (
    <>
      <button
        type="button"
        aria-label={label}
        onClick={async () =>
          setHasil((await salin(teks)) ? "Tersalin" : "Gagal menyalin")
        }
        className={`${kelasTautan} min-w-28`}
      >
        {hasil || "Salin nomor"}
      </button>
      <span role="status" className="sr-only">
        {hasil}
      </span>
    </>
  );
}
