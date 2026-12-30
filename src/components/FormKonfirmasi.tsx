"use client";

import { useRef, useState, type FormEvent } from "react";
import { BungaMekar } from "./ronce/Mekar";
import { useNamaTamu } from "@/lib/tamu";
import { pesanKonfirmasi, rapikanNomor, tautanWhatsapp } from "@/lib/whatsapp";
import { kelasIsian, kelasLabel, kelasTombol } from "./gaya";

interface Props {
  nomor: string;
  maksimalTamu: number;
  pasangan: string;
}

export function FormKonfirmasi({ nomor, maksimalTamu, pasangan }: Props) {
  const namaDariLink = useNamaTamu();
  const [namaDiketik, setNamaDiketik] = useState<string | null>(null);
  const [hadir, setHadir] = useState(true);
  const [jumlah, setJumlah] = useState(1);
  const [salahNama, setSalahNama] = useState(false);
  const [pratinjau, setPratinjau] = useState("");
  const [terkirim, setTerkirim] = useState(false);
  const isianNama = useRef<HTMLInputElement>(null);

  const nama = namaDiketik ?? namaDariLink;
  const nomorBersih = rapikanNomor(nomor);

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    const namaRapi = nama.trim();
    setSalahNama(!namaRapi);
    if (!namaRapi) {
      isianNama.current?.focus();
      return;
    }
    const pesan = pesanKonfirmasi({ nama: namaRapi, hadir, jumlah }, pasangan);
    if (!nomorBersih) {
      setPratinjau(pesan);
      return;
    }
    const tautan = tautanWhatsapp(nomorBersih, pesan);
    // Sebagian browser di dalam aplikasi menolak tab baru.
    if (!window.open(tautan, "_blank")) location.href = tautan;
    setTerkirim(true);
  };

  return (
    <form onSubmit={kirim} noValidate className="grid max-w-md gap-10">
      <div>
        <label htmlFor="konfirmasi-nama" className={kelasLabel}>
          Nama
        </label>
        <input
          ref={isianNama}
          id="konfirmasi-nama"
          autoComplete="name"
          maxLength={60}
          value={nama}
          onChange={(e) => {
            setNamaDiketik(e.target.value);
            setSalahNama(false);
          }}
          aria-invalid={salahNama}
          aria-describedby={salahNama ? "konfirmasi-nama-salah" : undefined}
          className={kelasIsian}
        />
        {salahNama && (
          <p id="konfirmasi-nama-salah" className="mt-2 text-(--aksen)">
            Mohon isi nama Anda.
          </p>
        )}
      </div>

      <fieldset>
        <legend className={kelasLabel}>Kehadiran</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { nilai: true, label: "Hadir" },
            { nilai: false, label: "Tidak hadir" },
          ].map((p) => (
            <label
              key={p.label}
              className="tekan flex min-h-20 cursor-pointer items-center rounded-[1.25rem] border border-(--teks)/55 px-6 font-judul text-[1.75rem] leading-none has-checked:border-(--teks) has-checked:bg-(--teks) has-checked:text-(--balik) has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--aksen)"
            >
              <input
                type="radio"
                name="kehadiran"
                className="sr-only"
                checked={hadir === p.nilai}
                onChange={() => setHadir(p.nilai)}
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      {hadir && (
        <div>
          <label htmlFor="konfirmasi-jumlah" className={kelasLabel}>
            Jumlah tamu, termasuk Anda
          </label>
          <div className="relative">
          <select
            id="konfirmasi-jumlah"
            value={jumlah}
            onChange={(e) => setJumlah(Number(e.target.value))}
            className={`${kelasIsian} appearance-none pr-8`}
          >
            {Array.from({ length: maksimalTamu }, (_, i) => (
              <option key={i} value={i + 1} className="bg-marun text-melati">
                {i + 1} orang
              </option>
            ))}
          </select>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-0 size-5 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
          </div>
        </div>
      )}

      <div>
        <button type="submit" className={`${kelasTombol} w-full sm:w-auto`}>
          Kirim lewat WhatsApp
        </button>
        {!nomorBersih && (
          <p className="mt-5 text-(--aksen)">
            Nomor WhatsApp penerima belum diisi, jadi konfirmasi belum bisa
            dikirim.
          </p>
        )}
        <div role="status">
          {terkirim && (
            <div className="mt-8 flex flex-wrap items-center gap-7">
              <BungaMekar className="size-24 shrink-0" />
              <p>Pesan Anda sudah siap di WhatsApp. Tinggal tekan kirim.</p>
            </div>
          )}
          {pratinjau && (
            <div className="mt-6">
              <p className="font-semibold">Pesan yang nanti terkirim:</p>
              <p className="wrap-anywhere whitespace-pre-line">{pratinjau}</p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
