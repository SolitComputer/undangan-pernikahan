import { Amplop } from "@/components/Amplop";
import { TombolSalin } from "@/components/TombolSalin";
import { undangan } from "@/data/undangan";
import { Bagian } from "./Bagian";

export function KadoBagian() {
  const { judul, pengantar, rekening } = undangan.kado;
  return (
    <Bagian id="kado" judul={judul} pengantar={pengantar}>
      <Amplop>
        <ul>
          {rekening.map((r) => (
            <li
              key={`${r.bank}-${r.nomor}-${r.atasNama}`}
              className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-(--teks)/30 py-7"
            >
              <div>
                <p>
                  {r.bank}
                  {r.contoh && <span className="text-(--aksen)"> (contoh)</span>}
                </p>
                <p className="my-1 font-judul text-[min(2rem,9.5vw)] leading-tight wrap-anywhere">{r.nomor}</p>
                <p>a.n. {r.atasNama}</p>
              </div>
              <TombolSalin teks={r.nomor} label={`Salin nomor rekening ${r.atasNama}`} />
            </li>
          ))}
        </ul>
      </Amplop>
    </Bagian>
  );
}
