"use client";

import { useId, useState, type ReactNode } from "react";

/** Amplop kecil. Isinya baru tampil setelah dibuka. */
export function Amplop({ children }: { children: ReactNode }) {
  const [terbuka, setTerbuka] = useState(false);
  const id = useId();
  return (
    <div data-amplop={terbuka}>
      <button
        type="button"
        aria-expanded={terbuka}
        aria-controls={id}
        onClick={() => setTerbuka((t) => !t)}
        className="tekan block text-left"
      >
        <span className="amplop" aria-hidden="true">
          <span className="amplop-dalam" />
          <span className="amplop-surat" />
          <svg className="amplop-badan" viewBox="0 0 240 150">
            <path d="M0 0L120 84L240 0V146Q240 150 236 150H4Q0 150 0 146Z" fill="var(--melati)" />
            <path d="M0 150L104 73L120 84L136 73L240 150Z" fill="var(--melati-teduh)" />
            <path d="M3 149L120 64L237 149Z" fill="var(--melati)" />
          </svg>
          <span className="amplop-tutup" />
        </span>
        <span className="mt-5 inline-block min-h-8 font-semibold underline decoration-1 underline-offset-[6px]">
          {terbuka ? "Tutup amplop" : "Buka amplop"}
        </span>
      </button>
      <div id={id} hidden={!terbuka} className="amplop-isi mt-6">
        {children}
      </div>
    </div>
  );
}
