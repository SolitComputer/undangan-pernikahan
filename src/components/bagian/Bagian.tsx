import type { ReactNode } from "react";

interface Props {
  id: string;
  judul: string;
  pengantar?: string;
  /** Waktu di langit saat bagian ini dibaca: 0 malam sampai 3 fajar */
  langit?: number;
  children: ReactNode;
}

/** Tepi teks dan jarak antarbagian diatur di sini, sama untuk semua bagian. */
export const kelasBagian =
  "relative py-(--jarak-bagian) pr-(--lajur-ronce) pl-(--tepi)";

export const kelasJudul =
  "font-judul text-(length:--huruf-besar) leading-[0.94] tracking-[-0.025em] text-balance wrap-break-word";

export function Bagian({ id, judul, pengantar, langit, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`judul-${id}`}
      data-langit={langit}
      className={kelasBagian}
    >
      <div className="max-w-140">
        <h2 id={`judul-${id}`} className={kelasJudul}>
          {judul}
        </h2>
        {pengantar && <p className="mt-6 max-w-sm">{pengantar}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
