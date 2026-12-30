import type { Warna } from "../tema/warna";

/**
 * Generator SVG melati dan ronce. Semuanya fungsi murni yang menghasilkan
 * string, dijalankan saat build, dengan angka acak berbenih supaya hasilnya
 * selalu sama. Cahaya selalu datang dari kiri atas.
 */

type Acak = () => number;

function acakBerbenih(benih: number): Acak {
  let a = benih >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (x: number) => String(Math.round(x * 10) / 10);
const n2 = (x: number) => String(Math.round(x * 100) / 100);

export function campur(a: string, b: string, t: number): string {
  const angka = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const pb = angka(b);
  return `#${angka(a)
    .map((x, i) => Math.round(x + (pb[i] - x) * t).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** 0 = menghadap cahaya, 1 = membelakangi. Sudut 0 berarti ke atas. */
const teduhnya = (sudut: number) =>
  (1 - Math.cos(((sudut + 45) * Math.PI) / 180)) / 2;

/**
 * Satu kelopak menghadap ke atas dari titik 0,0, tidak simetris, dengan sisi
 * terang di kiri dan sisi teduh di kanan.
 */
function kelopak(
  w: Warna,
  r: number,
  l: number,
  sudut: number,
  acak: Acak,
  halus: boolean,
): string {
  const ki = l * (0.9 + acak() * 0.22);
  const ka = l * (0.86 + acak() * 0.3);
  const miring = (acak() - 0.35) * l * 0.5;
  const kiri = `C${n(-ki * 0.45)} ${n(-r * 0.16)} ${n(-ki * 1.15)} ${n(-r * 0.46)} ${n(-ki * 0.95)} ${n(-r * 0.74)}C${n(-ki * 0.8)} ${n(-r * 0.93)} ${n(miring - ki * 0.5)} ${n(-r * 1.03)} ${n(miring)} ${n(-r * 1.03)}`;
  const kanan = `C${n(miring + ka * 0.5)} ${n(-r * 1.03)} ${n(ka)} ${n(-r * 0.88)} ${n(ka)} ${n(-r * 0.62)}C${n(ka * 0.96)} ${n(-r * 0.36)} ${n(ka * 0.4)} ${n(-r * 0.14)} 0 0Z`;
  const f = teduhnya(sudut);
  const dasar = campur(w.melati, w.melatiTeduh, f * 0.85);
  const tepi = campur(w.melatiTeduh, w.melatiBayang, 0.35 + f * 0.4);
  let s = `<g transform='rotate(${n(sudut)})'><path d='M0 0${kiri}${kanan}' fill='${dasar}' stroke='${tepi}' stroke-width='${halus ? 0.35 : 0.55}'/>`;
  // Sisi teduh, dibatasi lipatan tengah yang melengkung.
  s += `<path d='M0 0C${n(ka * 0.1)} ${n(-r * 0.4)} ${n(miring + ka * 0.3)} ${n(-r * 0.7)} ${n(miring)} ${n(-r * 1.03)}${kanan}' fill='${w.melatiBayang}' fill-opacity='${n2(0.08 + f * 0.24)}'/>`;
  if (halus) {
    // Urat dan tepi yang sedikit menggulung, hanya untuk bunga besar.
    s += `<path d='M${n(-ki * 0.12)} ${n(-r * 0.3)}Q${n(-ki * 0.5)} ${n(-r * 0.55)} ${n(-ki * 0.46)} ${n(-r * 0.82)}M${n(ka * 0.12)} ${n(-r * 0.3)}Q${n(ka * 0.5)} ${n(-r * 0.52)} ${n(ka * 0.5)} ${n(-r * 0.78)}M0 ${n(-r * 0.25)}Q${n(miring * 0.4)} ${n(-r * 0.6)} ${n(miring)} ${n(-r * 0.9)}' fill='none' stroke='${w.melatiBayang}' stroke-opacity='.4' stroke-width='.35'/>`;
    s += `<path d='M${n(-ki * 0.92)} ${n(-r * 0.76)}C${n(-ki * 0.78)} ${n(-r * 0.94)} ${n(miring - ki * 0.5)} ${n(-r * 1.03)} ${n(miring)} ${n(-r * 1.03)}C${n(miring - ki * 0.3)} ${n(-r * 0.92)} ${n(-ki * 0.66)} ${n(-r * 0.86)} ${n(-ki * 0.92)} ${n(-r * 0.76)}Z' fill='${w.melati}'/>`;
  }
  return `${s}</g>`;
}

function lingkar(
  w: Warna,
  jumlah: number,
  r: number,
  l: number,
  acak: Acak,
  putar = 0,
  halus = false,
): string {
  const daun = Array.from({ length: jumlah }, (_, i) => {
    const sudut = putar + (360 / jumlah) * i + (acak() - 0.5) * 16;
    return kelopak(w, r * (0.88 + acak() * 0.2), l * (0.92 + acak() * 0.16), sudut, acak, halus);
  });
  // Urutan tumpuk diacak sedikit supaya tidak tampak seperti kipas.
  if (jumlah > 5) daun.push(...daun.splice(1, 1), ...daun.splice(3, 1));
  return daun.join("");
}

const sela = (r: number) => `<circle r='${n(r)}' fill='url(#sl)'/>`;

const gradienSela = (w: Warna) =>
  `<radialGradient id='sl'><stop offset='.25' stop-color='${w.melatiBayang}' stop-opacity='.75'/><stop offset='1' stop-color='${w.melatiBayang}' stop-opacity='0'/></radialGradient>`;

const putik = (w: Warna, r: number) =>
  `<circle r='${n(r)}' fill='${campur(w.kuncup, w.melatiTeduh, 0.45)}'/><circle cx='${n(-r * 0.25)}' cy='${n(-r * 0.25)}' r='${n(r * 0.5)}' fill='${campur(w.melati, w.kuncup, 0.12)}'/>`;

/**
 * Gradien dan bentuk dasar: kuncup terang (k1-k3), kuncup teduh (t1-t2),
 * setengah mekar (s1, s2), mekar (b1-b3), kantil (kt), dan daun (dn).
 */
export function defsMelati(w: Warna): string {
  const acak = acakBerbenih(77);
  const hijauTeduh = campur(w.kuncup, w.marunTua, 0.32);
  const kuncup = (id: string, l: number, p: number, isi: string, lengkung: number) => {
    const e = lengkung * l;
    const badan = `M0 0C${n(l * 0.75)} ${n(p * 0.04)} ${n(l * 1.18)} ${n(p * 0.34)} ${n(l + e * 0.3)} ${n(p * 0.62)}C${n(l * 0.8 + e)} ${n(p * 0.85)} ${n(l * 0.25 + e)} ${n(p * 0.97)} ${n(e)} ${n(p)}C${n(-l * 0.3 + e)} ${n(p * 0.94)} ${n(-l * 0.86)} ${n(p * 0.82)} ${n(-l)} ${n(p * 0.58)}C${n(-l * 1.12)} ${n(p * 0.32)} ${n(-l * 0.7)} ${n(p * 0.05)} 0 0Z`;
    return (
      `<g id='${id}'><path d='${badan}' transform='translate(1.6 2)' fill='${w.marunTua}' fill-opacity='.22'/><path d='${badan}' fill='url(#${isi})'/>` +
      `<path d='M${n(l * 0.2)} ${n(p * 0.1)}C${n(l * 0.8)} ${n(p * 0.36)} ${n(l * 0.5)} ${n(p * 0.74)} ${n(e)} ${n(p)}C${n(l * 0.25 + e)} ${n(p * 0.97)} ${n(l * 0.8 + e)} ${n(p * 0.85)} ${n(l + e * 0.3)} ${n(p * 0.62)}C${n(l * 1.18)} ${n(p * 0.34)} ${n(l * 0.75)} ${n(p * 0.08)} ${n(l * 0.2)} ${n(p * 0.1)}Z' fill='${w.melatiBayang}' fill-opacity='.36'/>` +
      `<path d='M${n(-l * 0.6)} ${n(p * 0.14)}Q${n(-l * 0.3)} ${n(-p * 0.08)} 0 ${n(-p * 0.09)}Q${n(l * 0.3)} ${n(-p * 0.08)} ${n(l * 0.6)} ${n(p * 0.14)}Q${n(l * 0.2)} ${n(p * 0.08)} 0 ${n(p * 0.22)}Q${n(-l * 0.2)} ${n(p * 0.08)} ${n(-l * 0.6)} ${n(p * 0.14)}Z' fill='${w.kuncup}'/></g>`
    );
  };
  // Setengah mekar, dilihat dari samping: mangkuk kelopak yang mulai membuka.
  const setengah = (id: string, r: number, sudut: number[]) =>
    `<g id='${id}'><ellipse cx='2' cy='${n(r * 0.7)}' rx='${n(r * 0.8)}' ry='${n(r * 0.6)}' fill='${w.marunTua}' fill-opacity='.2'/>${sudut
      .map((a) => kelopak(w, r * (0.92 + acak() * 0.16), r * 0.36, 180 + a, acak, false))
      .join("")}<path d='M-4 3Q-3-3 0-4Q3-3 4 3Q1.5 2 0 6Q-1.5 2-4 3Z' fill='${w.kuncup}'/><path d='M0-4Q3-3 4 3Q1.5 2 0 6Z' fill='${hijauTeduh}'/></g>`;
  const alas = (r: number) =>
    `<circle cx='2' cy='2.8' r='${n(r)}' fill='${w.marunTua}' fill-opacity='.26'/>`;
  return (
    `<linearGradient id='ku' x1='0' x2='1' y1='0' y2='.3'><stop offset='.2' stop-color='${w.melati}'/><stop offset='1' stop-color='${w.melatiTeduh}'/></linearGradient>` +
    `<linearGradient id='kd' x1='0' x2='1' y1='0' y2='.3'><stop stop-color='${campur(w.melati, w.melatiTeduh, 0.7)}'/><stop offset='1' stop-color='${campur(w.melatiTeduh, w.melatiBayang, 0.6)}'/></linearGradient>` +
    `<linearGradient id='km' x1='0' x2='.5' y1='1' y2='0'><stop offset='.05' stop-color='${w.merahMuda}'/><stop offset='.5' stop-color='${w.melati}'/></linearGradient>` +
    gradienSela(w) +
    kuncup("k1", 5.7, 21, "ku", -0.12) +
    kuncup("k2", 4.5, 24, "ku", 0.18) +
    kuncup("k3", 5.4, 17.5, "km", 0.05) +
    kuncup("t1", 5.6, 20.5, "kd", 0.14) +
    kuncup("t2", 4.6, 23, "kd", -0.16) +
    setengah("s1", 18, [-52, 50, -26, 28, 2]) +
    setengah("s2", 17, [-34, 38, 0]) +
    `<g id='b1'>${alas(15)}${lingkar(w, 7, 18, 6.6, acak)}${sela(10)}${lingkar(w, 5, 10.5, 4.8, acak, 25)}${putik(w, 1.9)}</g>` +
    `<g id='b2'>${alas(13)}${lingkar(w, 6, 16, 7, acak, 12)}${sela(8)}${putik(w, 2.3)}</g>` +
    `<g id='b3'>${alas(15)}${lingkar(w, 8, 17.5, 6, acak, 8)}${sela(13)}${lingkar(w, 7, 12.5, 4.9, acak, 30)}${sela(7.5)}${lingkar(w, 4, 7, 3.8, acak, 10)}</g>` +
    `<g id='kt'><path d='M0 0C7 4 9.5 20 7.5 32C6 42 2 50 0 53C-2 50-6 42-7.5 32C-9.5 20-7 4 0 0Z' fill='url(#ku)'/><path d='M1 3C7 16 5.5 36 0 53C2 50 6 42 7.5 32C9.5 20 7 4 1 3Z' fill='${w.melatiBayang}' fill-opacity='.42'/><path d='M-3 6C-6 18-5 32-2 44' fill='none' stroke='${w.melatiTeduh}' stroke-width='.8'/><path d='M-5 7Q-3-3 0-4Q3-3 5 7Q2 5 0 10Q-2 5-5 7Z' fill='${w.kuncup}'/><path d='M0-4Q3-3 5 7Q2 5 0 10Z' fill='${hijauTeduh}'/></g>` +
    `<g id='dn'><path d='M0 0C7 3 10 13 0 25C-10 13-7 3 0 0Z' fill='${w.kuncup}'/><path d='M0 0C7 3 10 13 0 25Z' fill='${hijauTeduh}'/></g>`
  );
}

export function pakai(
  id: string,
  x: number,
  y: number,
  putar: number,
  skala: number,
): string {
  return `<use href='#${id}' transform='translate(${n(x)} ${n(y)})rotate(${Math.round(putar)})scale(${n2(skala)})'/>`;
}

export const LEBAR_RUAS = 80;
export const TINGGI_RUAS = 480;
const TENGAH = LEBAR_RUAS / 2;
/** Di sekitar sambungan, isi semua ruas sama supaya bisa disusun bebas. */
const SAMBUNGAN = 34;

const BUNGA = ["b1", "s1", "b3", "b2", "s2", "b1", "b3"] as const;

/** Satu simpul ronce: kuncup kiri, kanan, dan depan. `arah` = arah untaian. */
function simpul(acak: Acak, x: number, y: number, arah = 0): string {
  const terang = () => {
    const a = acak();
    return a < 0.5 ? "k1" : a < 0.88 ? "k2" : "k3";
  };
  const teduh = () => (acak() < 0.55 ? "t1" : "t2");
  let s = "";
  // Sesekali satu kuncup mencuat, supaya garis tepinya tidak rata.
  if (acak() < 0.16) {
    const sisi = acak() < 0.5 ? -1 : 1;
    s += pakai(sisi < 0 ? "k2" : "t2", x + sisi * 6, y, arah - sisi * (58 + acak() * 34), 0.9 + acak() * 0.2);
  }
  s += pakai(terang(), x - 3, y, arah + 34 + acak() * 34, 0.76 + acak() * 0.28);
  s += pakai(teduh(), x + 3, y + 2, arah - 34 - acak() * 34, 0.76 + acak() * 0.28);
  s += pakai(terang(), x + (acak() - 0.5) * 7, y + 1, arah + (acak() - 0.5) * 38, 0.74 + acak() * 0.24);
  return s;
}

const mekarDi = (acak: Acak, x: number, y: number, skala = 1): string => {
  const id = BUNGA[Math.floor(acak() * BUNGA.length)];
  const sisi = acak() < 0.5 ? -1 : 1;
  const samping = id.startsWith("s");
  return pakai(
    id,
    x + sisi * (samping ? 6 : 2 + acak() * 9),
    y,
    samping ? -sisi * (30 + acak() * 40) : (acak() - 0.5) * 50,
    (0.72 + acak() * 0.45) * skala,
  );
};

interface Butir {
  y: number;
  svg: string;
}

function isiRentang(
  acak: Acak,
  dari: number,
  sampai: number,
  geser: (y: number) => number,
  bungaPertama: number,
): Butir[] {
  const butir: Butir[] = [];
  let bungaBerikut = bungaPertama;
  for (let y = dari; y < sampai; y += 7.6 + acak() * 2.4) {
    const x = TENGAH + geser(y);
    butir.push({ y, svg: simpul(acak, x, y) });
    if (y >= bungaBerikut) {
      butir.push({ y: y - 9, svg: mekarDi(acak, x, y + 4) });
      bungaBerikut = y + 34 + acak() * acak() * 120;
    }
  }
  return butir;
}

const bungkus = (w: Warna, l: number, t: number, isi: string) =>
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${l} ${t}' width='${l}' height='${t}'><defs>${defsMelati(w)}</defs>${isi}</svg>`;

/** Bayangan jatuh lembut tanpa filter: goresan bertumpuk yang makin sempit. */
const bayangan = (w: Warna, jalur: string) =>
  [50, 45, 40, 35, 30]
    .map((l) => `<path d='${jalur}' fill='none' stroke='${w.marunTua}' stroke-width='${l}' stroke-opacity='.055'/>`)
    .join("");

function isiRuas(w: Warna, benih: number, lengkung: number): string {
  const T = TINGGI_RUAS;
  const geser = (y: number) => (lengkung * (1 - Math.cos((2 * Math.PI * y) / T))) / 2;
  const sambung = isiRentang(acakBerbenih(5), -SAMBUNGAN, SAMBUNGAN - 4, () => 0, 999);
  const pindah = (dy: number) =>
    `<g transform='translate(0 ${dy})'>${sambung.toReversed().map((b) => b.svg).join("")}</g>`;
  const acak = acakBerbenih(benih);
  const tengah = isiRentang(acak, SAMBUNGAN, T - SAMBUNGAN - 4, geser, SAMBUNGAN + 20 + acak() * 50)
    .sort((a, b) => b.y - a.y)
    .map((b) => b.svg)
    .join("");
  const c = TENGAH + 5;
  const jalur = `M${c} -10V0C${c} ${T * 0.18} ${c + lengkung} ${T * 0.32} ${c + lengkung} ${T / 2}S${c} ${T * 0.82} ${c} ${T}V${T + 10}`;
  // Bagian atas menimpa bagian bawah, seperti susunan genting.
  return bayangan(w, jalur) + pindah(T) + tengah + pindah(0);
}

/** Satu ruas ronce. Ruas mana pun bisa disambung ke ruas mana pun. */
export const svgRuas = (w: Warna, benih: number, lengkung: number): string =>
  bungkus(w, LEBAR_RUAS, TINGGI_RUAS, isiRuas(w, benih, lengkung));

export const TINGGI_UJUNG = 150;

/** Ujung untaian: gugus bunga lalu kuncup kantil, seperti ronce pengantin. */
function isiUjung(w: Warna): string {
  const c = TENGAH;
  return (
    `<path d='M${c} 30L${c} 84M${c} 40Q${c - 9} 62 ${c - 11} 76M${c} 40Q${c + 9} 60 ${c + 12} 70' fill='none' stroke='${w.kuncup}' stroke-width='1.2'/>` +
    pakai("kt", c - 11, 76, 7, 0.82) +
    pakai("kt", c + 12, 70, -9, 0.78) +
    pakai("kt", c, 84, 0, 1) +
    pakai("k1", c - 9, 50, 40, 0.8) +
    pakai("t2", c + 9, 48, -42, 0.8) +
    pakai("k1", c, 54, 4, 0.9) +
    pakai("dn", c - 9, 32, 72, 0.8) +
    pakai("dn", c + 9, 34, -66, 0.75) +
    pakai("s1", c - 9, 32, 34, 0.8) +
    pakai("b1", c + 9, 34, 20, 0.86) +
    pakai("b3", c - 4, 20, 10, 1.05)
  );
}

export const svgUjung = (w: Warna): string =>
  bungkus(w, LEBAR_RUAS, TINGGI_UJUNG, isiUjung(w));

type Titik = readonly [number, number];

/** Titik-titik berjarak sama di sepanjang kurva, lengkap dengan arahnya. */
function susuri(kurva: (t: number) => Titik, jarak: number) {
  const hasil: { x: number; y: number; arah: number }[] = [];
  let [px, py] = kurva(0);
  let tempuh = jarak;
  for (let i = 1; i <= 800; i++) {
    const [x, y] = kurva(i / 800);
    tempuh += Math.hypot(x - px, y - py);
    if (tempuh >= jarak) {
      tempuh = 0;
      hasil.push({ x, y, arah: (Math.atan2(y - py, x - px) * 180) / Math.PI - 90 });
    }
    [px, py] = [x, y];
  }
  return hasil;
}

/** Ronce yang mengikuti kurva bebas. Kuncup menunjuk ke arah jalannya kurva. */
function ronceKurva(kurva: (t: number) => Titik, benih: number): string {
  const acak = acakBerbenih(benih);
  let bunga = 5;
  return susuri(kurva, 8.6)
    .map(({ x, y, arah }, i) => {
      let s = simpul(acak, x, y, arah);
      if (i === bunga) {
        s = mekarDi(acak, x, y) + s;
        bunga += 5 + Math.floor(acak() * 9);
      }
      return s;
    })
    .toReversed()
    .join("");
}

const jalurKurva = (kurva: (t: number) => Titik, dx: number, dy: number) =>
  `M${Array.from({ length: 25 }, (_, i) => kurva(i / 24))
    .map(([x, y]) => `${n(x + dx)} ${n(y + dy)}`)
    .join("L")}`;

/**
 * Ukuran gambar lengkungan. `bawah` = titik terendah kuncup yang menjuntai;
 * di bawahnya gambar kosong. Tata letak halaman memakai angka ini.
 */
export const LENGKUNG = { lebar: 420, tinggi: 170, bawah: 157 } as const;

/** Lengkungan di antara dua nama, menggantung dari kiri ke kanan. */
export function svgLengkung(w: Warna): string {
  const { lebar: L, tinggi: T } = LENGKUNG;
  const dalam = 96;
  const sisi = (arah: 1 | -1) => (t: number): Titik => {
    const x = t * (L / 2);
    const u = 1 - t;
    return [arah === 1 ? x : L - x, 14 + dalam * (1 - u * u * (0.75 + 0.25 * u))];
  };
  const isi =
    bayangan(w, jalurKurva(sisi(1), 4, 7)) +
    bayangan(w, jalurKurva(sisi(-1), 4, 7)) +
    ronceKurva(sisi(1), 21) +
    ronceKurva(sisi(-1), 63) +
    pakai("dn", 196, 112, 58, 1) +
    pakai("dn", 226, 112, -56, 1) +
    pakai("k1", 200, 124, 22, 1.1) +
    pakai("t1", 222, 124, -20, 1.1) +
    pakai("k2", 211, 128, 2, 1.15) +
    pakai("b2", 192, 108, -10, 1) +
    pakai("b1", 230, 109, 14, 1.05) +
    pakai("b3", 211, 112, 0, 1.4);
  return bungkus(w, L, T, isi);
}

/**
 * Belokan di penutup: menyambung untaian utama (tepi kanan atas) ke pusat
 * bunga besar. Sumbu untaian ada di x = 200.
 */
export const BELOK = { lebar: 240, tinggi: 250, sumbu: 200 } as const;

export function svgBelok(w: Warna): string {
  const p: Titik[] = [[BELOK.sumbu, -4], [BELOK.sumbu, 120], [70, 80], [56, 250]];
  const kurva = (t: number): Titik => {
    const u = 1 - t;
    const k = (i: 0 | 1) =>
      u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i];
    return [k(0), k(1)];
  };
  return bungkus(w, BELOK.lebar, BELOK.tinggi, bayangan(w, jalurKurva(kurva, 5, 4)) + ronceKurva(kurva, 35));
}

/** Bunga besar dalam tiga lapis terpisah, supaya bisa mekar lapis demi lapis. */
function svgLapisMekar(w: Warna, lapis: "luar" | "tengah" | "dalam"): string {
  const acak = acakBerbenih({ luar: 91, tengah: 14, dalam: 38 }[lapis]);
  const isi = {
    luar: () =>
      `<radialGradient id='jt'><stop offset='.55' stop-color='${w.malam}' stop-opacity='.34'/><stop offset='1' stop-color='${w.malam}' stop-opacity='0'/></radialGradient><ellipse cx='7' cy='10' rx='52' ry='51' fill='url(#jt)'/>` +
      lingkar(w, 8, 49, 19, acak, 6, true) + sela(40),
    tengah: () => sela(35) + lingkar(w, 7, 34, 14, acak, 28, true) + sela(24),
    dalam: () => sela(21) + lingkar(w, 5, 20, 9.5, acak, 10, true) + sela(10) + putik(w, 3.4),
  }[lapis]();
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-62 -62 124 124' width='480' height='480'><defs>${gradienSela(w)}</defs>${isi}</svg>`;
}

const svgKuncupTunggal = (w: Warna): string =>
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-31 -31 62 62' width='480' height='480'><defs>${defsMelati(w)}</defs>${pakai("s2", 0, -14, 0, 1.25)}</svg>`;

/**
 * Beberapa untaian dalam satu gambar, untuk gambar Open Graph. Tiap untaian:
 * [x, panjang, skala]. Panjang tidak boleh melebihi satu ruas.
 */
export function svgRangkaian(
  w: Warna,
  lebar: number,
  tinggi: number,
  helai: readonly (readonly [number, number, number])[],
): string {
  const isi = helai.map(([x, panjang, s], i) => {
    const { benih, lengkung } = RAGAM_RUAS[i % RAGAM_RUAS.length];
    const p = n(panjang / s);
    return (
      `<g transform='translate(${x} 0)scale(${s})'><clipPath id='c${i}'><rect width='${LEBAR_RUAS}' height='${p}'/></clipPath>` +
      `<g clip-path='url(#c${i})'>${isiRuas(w, benih, lengkung)}</g><g transform='translate(0 ${n(panjang / s - 22)})'>${isiUjung(w)}</g></g>`
    );
  });
  return bungkus(w, lebar, tinggi, isi.join(""));
}

export const RAGAM_RUAS = [
  { benih: 11, lengkung: 5 },
  { benih: 29, lengkung: -5 },
  { benih: 47, lengkung: 3 },
] as const;

export const berkasRuas = RAGAM_RUAS.map((_, i) => `ruas-${i + 1}.svg`);

/** Berkas di /ronce, dibuat saat build oleh src/app/ronce. */
export const gambarRonce: Record<string, (w: Warna) => string> = {
  ...Object.fromEntries(
    RAGAM_RUAS.map((r, i) => [berkasRuas[i], (w: Warna) => svgRuas(w, r.benih, r.lengkung)]),
  ),
  "ujung.svg": svgUjung,
  "lengkung.svg": svgLengkung,
  "belok.svg": svgBelok,
  "kuncup.svg": svgKuncupTunggal,
  "mekar-luar.svg": (w) => svgLapisMekar(w, "luar"),
  "mekar-tengah.svg": (w) => svgLapisMekar(w, "tengah"),
  "mekar-dalam.svg": (w) => svgLapisMekar(w, "dalam"),
};
