import { KuncupMekar } from "@/components/ronce/Mekar";
import { undangan } from "@/data/undangan";
import { MOMEN_MAKSIMAL } from "@/lib/bagian";
import { Bagian } from "./Bagian";

export function CeritaBagian() {
  const { judul, momen } = undangan.cerita;
  return (
    <Bagian id="cerita" judul={judul} langit={1.4}>
      <ol className="grid gap-24 pt-10">
        {momen.slice(0, MOMEN_MAKSIMAL).map((m) => (
          <li key={m.judul} className="relative">
            <KuncupMekar className="mekar-momen" />
            <p className="momen-waktu font-judul text-[4.5rem] leading-[0.85] tracking-[-0.03em] text-(--aksen) sm:text-8xl">
              {m.waktu}
            </p>
            <h3 className="mt-5 font-judul text-2xl leading-tight">{m.judul}</h3>
            <p className="mt-2 max-w-xs">{m.cerita}</p>
          </li>
        ))}
      </ol>
    </Bagian>
  );
}
