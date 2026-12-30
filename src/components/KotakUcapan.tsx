"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { UcapanContoh } from "@/data/tipe";
import {
  BATAS_NAMA,
  BATAS_PESAN,
  sumberUcapan,
  type Ucapan,
} from "@/lib/ucapan";
import { useNamaTamu } from "@/lib/tamu";
import { BungaMekar } from "./ronce/Mekar";
import { kelasIsian, kelasLabel, kelasTombol } from "./gaya";

function Butir({ nama, pesan, tanggal }: UcapanContoh & { tanggal?: string }) {
  return (
    <li className="py-6">
      <p className="font-judul text-2xl leading-snug wrap-anywhere whitespace-pre-line">
        {pesan}
      </p>
      <p className="mt-2 wrap-anywhere text-(--aksen)">
        {nama}
        {tanggal && `, ${tanggal}`}
      </p>
    </li>
  );
}

const formatTanggal = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long" });

export function KotakUcapan({ contoh }: { contoh: UcapanContoh[] }) {
  const namaDariLink = useNamaTamu();
  const [namaDiketik, setNamaDiketik] = useState<string | null>(null);
  const [pesan, setPesan] = useState("");
  const [daftar, setDaftar] = useState<Ucapan[]>([]);
  const [mengirim, setMengirim] = useState(false);
  /** Bertambah setiap ucapan tersimpan, supaya bunganya mekar lagi. */
  const [terkirim, setTerkirim] = useState(0);
  const [kabar, setKabar] = useState("");
  const isianNama = useRef<HTMLInputElement>(null);
  const isianPesan = useRef<HTMLTextAreaElement>(null);

  const nama = namaDiketik ?? namaDariLink;

  useEffect(() => {
    let batal = false;
    sumberUcapan
      .ambil()
      .then((isi) => {
        if (!batal) setDaftar(isi);
      })
      .catch(() => {
        if (!batal) setKabar("Ucapan belum bisa dimuat. Coba lagi nanti.");
      });
    return () => {
      batal = true;
    };
  }, []);

  const kirim = async (e: FormEvent) => {
    e.preventDefault();
    if (mengirim) return;
    if (!nama.trim() || !pesan.trim()) {
      setTerkirim(0);
      setKabar("Mohon isi nama dan ucapan.");
      (nama.trim() ? isianPesan : isianNama).current?.focus();
      return;
    }
    setMengirim(true);
    try {
      const baru = await sumberUcapan.kirim({ nama, pesan });
      setDaftar((lama) => [baru, ...lama]);
      setPesan("");
      setTerkirim((n) => n + 1);
      setKabar("Terima kasih, ucapan Anda sudah tersimpan.");
    } catch {
      setTerkirim(0);
      setKabar("Ucapan belum tersimpan. Coba kirim sekali lagi.");
    } finally {
      setMengirim(false);
    }
  };

  return (
    <>
      <form onSubmit={kirim} noValidate className="grid max-w-md gap-10">
        <div>
          <label htmlFor="ucapan-nama" className={kelasLabel}>
            Nama
          </label>
          <input
            ref={isianNama}
            id="ucapan-nama"
            autoComplete="name"
            maxLength={BATAS_NAMA}
            value={nama}
            onChange={(e) => setNamaDiketik(e.target.value)}
            className={kelasIsian}
          />
        </div>
        <div>
          <label htmlFor="ucapan-pesan" className={kelasLabel}>
            Ucapan
          </label>
          <textarea
            ref={isianPesan}
            id="ucapan-pesan"
            rows={3}
            maxLength={BATAS_PESAN}
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            className={`${kelasIsian} resize-y`}
          />
        </div>
        <div>
          <button type="submit" disabled={mengirim} className={`${kelasTombol} w-full sm:w-auto`}>
            Kirim ucapan
          </button>
          <div role="status" className="flex flex-wrap items-center gap-7 has-[p]:mt-8">
            {terkirim > 0 && <BungaMekar key={terkirim} className="size-24 shrink-0" />}
            {kabar && <p>{kabar}</p>}
          </div>
          {sumberUcapan.keterangan && (
            <p className="mt-7 text-(--aksen)">{sumberUcapan.keterangan}</p>
          )}
        </div>
      </form>

      {daftar.length + contoh.length > 0 && (
        <ul className="mt-16">
          {daftar.map((u) => (
            <Butir key={u.id} nama={u.nama} pesan={u.pesan} tanggal={formatTanggal(u.dibuatPada)} />
          ))}
          {contoh.map((u) => (
            <Butir key={u.nama} {...u} />
          ))}
        </ul>
      )}
    </>
  );
}
