/**
 * Membuat ilustrasi contoh di public/images dengan warna dari src/tema/warna.ts.
 * Jalankan `npm run ilustrasi` setelah mengganti warna. Tidak perlu lagi kalau
 * galeri sudah memakai foto asli.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { campur, defsMelati, pakai } from "../src/lib/melati.ts";
import { warna as w } from "../src/tema/warna.ts";

const hijauTua = campur(w.kuncup, "#1B2A12", 0.58);
const hijauMuda = campur(w.kuncup, w.melati, 0.45);
const mawarTua = campur(w.merahMuda, w.marun, 0.35);
const mawarPucat = campur(w.merahMuda, w.melati, 0.5);
const kulitA = "#C58E70";
const kulitB = "#DBA88B";

const simpan = (nama: string, l: number, t: number, isi: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l} ${t}" width="${l}" height="${t}"><defs>${defsMelati(w)}</defs>${isi}</svg>\n`;
  writeFileSync(new URL(`../public/images/${nama}.svg`, import.meta.url), svg);
};
const kotak = (l: number, t: number, warna: string) =>
  `<rect width="${l}" height="${t}" fill="${warna}"/>`;
const goresan = (d: string, warna: string, tebal: number, lain = "") =>
  `<path d="${d}" fill="none" stroke="${warna}" stroke-width="${tebal}" stroke-linecap="round" stroke-linejoin="round" ${lain}/>`;
const bidang = (d: string, warna: string, lain = "") =>
  `<path d="${d}" fill="${warna}" ${lain}/>`;

/* ---------- Gedung beratap joglo ---------- */
function gedung(): string {
  let s = kotak(1200, 800, w.merahMuda);
  s += `<circle cx="600" cy="400" r="330" fill="${mawarPucat}"/>`;
  s += bidang("M0 560C160 470 300 520 420 540H780C930 500 1060 480 1200 550V800H0Z", campur(w.kuncup, w.merahMuda, 0.45));
  s += bidang("M0 640C200 600 1000 600 1200 640V800H0Z", w.kuncup);
  // Badan bangunan
  s += `<rect x="290" y="440" width="620" height="196" fill="${w.melatiTeduh}"/>`;
  s += `<rect x="290" y="440" width="620" height="34" fill="${mawarTua}" opacity=".45"/>`;
  s += bidang("M540 636V530C540 486 660 486 660 530V636Z", w.marun);
  s += bidang("M600 636V497C634 497 660 508 660 530V636Z", w.marunMuda);
  for (const x of [350, 436, 700, 786])
    s += `<rect x="${x}" y="510" width="64" height="126" fill="${w.marunMuda}"/><path d="M${x + 32} 510V636M${x} 562H${x + 64}" stroke="${w.melatiTeduh}" stroke-width="5"/>`;
  // Tiang
  for (const x of [262, 330, 510, 672, 852, 920])
    s += `<rect x="${x}" y="430" width="18" height="206" fill="${w.melati}"/><rect x="${x + 12}" y="430" width="6" height="206" fill="${w.melatiTeduh}"/><rect x="${x - 6}" y="622" width="30" height="14" fill="${mawarTua}"/>`;
  // Atap bertingkat
  s += bidang("M180 446C270 420 350 390 420 340H780C850 390 930 420 1020 446Z", w.marun);
  s += bidang("M600 340H780C850 390 930 420 1020 446H600Z", w.marunTua, `opacity=".45"`);
  s += bidang("M412 344C470 300 500 240 516 176H684C700 240 730 300 788 344Z", w.marunMuda);
  s += bidang("M600 176H684C700 240 730 300 788 344H600Z", w.marunTua, `opacity=".4"`);
  s += goresan("M508 176H692", w.melati, 9) + goresan("M412 344H788", w.melatiTeduh, 6) + goresan("M180 447H1020", w.melatiTeduh, 7);
  s += bidang("M600 116C616 138 618 156 612 174H588C582 156 584 138 600 116Z", w.melati);
  // Undakan dan jalan
  s += `<rect x="236" y="636" width="728" height="16" fill="${w.melati}"/><rect x="210" y="652" width="780" height="18" fill="${w.melatiTeduh}"/>`;
  s += bidang("M520 670H680L800 800H400Z", mawarPucat);
  // Ronce di antara tiang
  for (const [a, b] of [[280, 330], [348, 510], [528, 672], [690, 852], [870, 920]]) {
    const n = Math.round((b - a) / 13);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      s += pakai(i % 4 === 0 ? "b2" : "k1", a + (b - a) * t, 452 + 4 * t * (1 - t) * Math.min(38, (b - a) / 3), (t - 0.5) * -70, 0.72);
    }
  }
  // Pohon kecil
  for (const [x, y, r] of [[120, 560, 88], [1088, 566, 80]]) {
    s += goresan(`M${x} ${y + 100}V${y}`, hijauTua, 14);
    s += `<circle cx="${x}" cy="${y - 20}" r="${r}" fill="${hijauTua}"/><circle cx="${x - 18}" cy="${y - 38}" r="${r * 0.68}" fill="${campur(hijauTua, w.kuncup, 0.45)}"/>`;
    for (const [dx, dy] of [[-40, -50], [10, -70], [34, -14], [-20, 6], [-58, 4], [44, -50]])
      s += pakai("b2", x + dx, y + dy, dx * 3, 0.8);
  }
  return s;
}

/* ---------- Sepasang cincin ---------- */
function cincin(): string {
  let s = kotak(800, 1000, w.marunMuda) + `<circle cx="400" cy="450" r="318" fill="${w.marun}"/>`;
  const lingkaran = (cx: number, cy: number, warna: string, teduh: string, busur = "") => {
    const c = `cx="${cx}" cy="${cy}" fill="none" ${busur}`;
    return `<circle ${c} r="150" stroke="${teduh}" stroke-width="36"/><circle ${c} r="156" stroke="${warna}" stroke-width="22"/><circle ${c} r="137" stroke="${campur(teduh, w.marun, 0.35)}" stroke-width="5"/>`;
  };
  const mawar = [w.merahMuda, mawarTua] as const;
  const putih = [w.melati, w.melatiTeduh] as const;
  s += lingkaran(312, 420, ...mawar) + lingkaran(488, 470, ...putih);
  // Cincin pertama menimpa lagi di satu titik temu supaya saling mengait.
  s += `<clipPath id="kait"><rect x="370" y="250" width="130" height="150"/></clipPath><g clip-path="url(#kait)">${lingkaran(312, 420, ...mawar)}</g>`;
  s += `<g transform="translate(262 262)rotate(-18)"><path d="M-30 -8L-17 -34H17L30 -8L0 26Z" fill="${w.melati}"/><path d="M0 26L-12 -8L0 -34L12 -8Z" fill="${mawarPucat}"/><path d="M30 -8L0 26L12 -8Z" fill="${w.melatiTeduh}"/></g>`;
  // Alas bunga
  const bunga: [string, number, number, number, number][] = [
    ["dn", 130, 760, 60, 5], ["dn", 680, 770, -50, 5], ["dn", 400, 800, 10, 5],
    ["k2", 120, 700, 100, 4], ["k1", 690, 690, -110, 4], ["k3", 60, 800, 80, 4],
    ["b2", 150, 770, 10, 5], ["b1", 660, 780, 40, 5.4], ["b3", 290, 720, 0, 5], ["b2", 530, 725, 30, 4.8],
    ["b1", 60, 900, 0, 5], ["b3", 750, 910, 20, 5.2], ["b1", 410, 830, 15, 6.2], ["b2", 230, 890, 60, 5.6], ["b3", 580, 910, 0, 5.8], ["b2", 390, 985, 0, 5],
  ];
  return s + bunga.map((b) => pakai(...b)).join("");
}

/* ---------- Setangkai melati ---------- */
function melati(): string {
  let s = kotak(800, 1000, w.kuncup) + `<ellipse cx="400" cy="470" rx="320" ry="390" fill="${hijauMuda}" opacity=".55"/>`;
  s += goresan("M380 1010C400 820 330 700 380 540S470 330 440 210", hijauTua, 13);
  s += goresan("M362 690C280 660 220 620 180 560M372 560C470 540 540 500 590 430M432 330C380 290 330 270 290 210", hijauTua, 9);
  const daun = (x: number, y: number, putar: number, k: number) =>
    `<g transform="translate(${x} ${y})rotate(${putar})scale(${k})"><path d="M0 0C62 -30 96 -110 0 -230C-96 -110 -62 -30 0 0Z" fill="${hijauTua}"/><path d="M0 0C62 -30 96 -110 0 -230Z" fill="${campur(hijauTua, w.kuncup, 0.4)}"/><path d="M0 0V-205M0 -50L38 -88M0 -95L42 -136M0 -50L-38 -88M0 -95L-42 -136" fill="none" stroke="${hijauMuda}" stroke-width="3" opacity=".6"/></g>`;
  s += daun(385, 830, 68, 1.05) + daun(372, 790, -72, 1.1) + daun(372, 640, 78, 0.86) + daun(400, 470, -76, 0.86) + daun(446, 300, 62, 0.72);
  s += pakai("k1", 300, 220, 160, 5) + pakai("k2", 444, 222, 188, 5.6) + pakai("k3", 600, 440, 222, 5) + pakai("k1", 205, 590, 128, 5.4);
  s += pakai("b1", 560, 640, 20, 8) + pakai("b3", 340, 470, 0, 9.6) + pakai("b2", 190, 760, 0, 6);
  return s;
}

/* ---------- Dua tangan bergandengan ---------- */
function tangan(): string {
  let s = kotak(1200, 800, w.melatiTeduh) + `<circle cx="600" cy="430" r="330" fill="${w.merahMuda}"/>`;
  const teduhA = campur(kulitA, w.marun, 0.28);
  const teduhB = campur(kulitB, w.marun, 0.24);
  // Tangan kanan (kebaya putih) di belakang
  s += goresan("M1010 60L770 372", teduhB, 104) + goresan("M1000 52L760 364", kulitB, 92);
  s += bidang("M812 300C760 318 660 396 628 452C604 500 640 560 700 566C770 566 836 470 868 372Z", kulitB);
  s += bidang("M1240 -200L880 50L846 196L966 292L1240 60Z", w.melati);
  s += bidang("M1240 60L966 292L932 264L1240 -20Z", w.melatiTeduh);
  s += goresan("M848 198L966 292", w.merahMuda, 12);
  for (let i = 0; i < 5; i++) s += pakai("b2", 862 + i * 26, 194 + i * 21, i * 40, 1.15);
  // Lengan kiri (beskap marun)
  s += goresan("M190 60L430 372", teduhA, 118) + goresan("M200 52L440 364", kulitA, 106);
  s += bidang("M-40 -200L330 60L368 196L236 304L-40 70Z", w.marun);
  s += bidang("M-40 70L236 304L272 274L-40 -20Z", w.marunTua);
  s += goresan("M368 200L240 306", w.melati, 20);
  // Telapak kiri
  s += bidang("M382 296C450 306 540 368 588 424C622 470 606 548 548 574C480 598 402 530 360 380Z", kulitA);
  // Jari kanan yang melingkar dari belakang
  const jari = (d: string, warna: string, teduh: string, tebal: number) =>
    goresan(d, teduh, tebal + 7) + goresan(d, warna, tebal);
  // Jari tangan kiri menggenggam di depan, dari kelingking ke telunjuk
  s += jari("M520 540C560 582 612 610 654 604", kulitA, teduhA, 42);
  s += jari("M548 510C594 556 652 580 702 566", kulitA, teduhA, 46);
  s += jari("M572 470C622 514 682 534 734 514", kulitA, teduhA, 48);
  s += jari("M590 426C642 462 702 478 750 452", kulitA, teduhA, 47);
  s += bidang("M470 380C540 390 590 418 606 452C600 520 570 560 530 566C480 520 460 440 470 380Z", kulitA);
  // Kuku
  for (const [x, y, r] of [[657, 604, -4], [706, 565, -14], [738, 512, -20], [753, 450, -28]])
    s += `<rect x="${x - 11}" y="${y - 10}" width="24" height="19" rx="9" fill="${mawarPucat}" transform="rotate(${r} ${x} ${y})"/>`;
  // Ibu jari kanan di atas genggaman
  s += jari("M742 372C690 366 640 376 596 398", kulitB, teduhB, 48);
  s += `<rect x="580" y="388" width="28" height="21" rx="10" fill="${mawarPucat}" transform="rotate(-24 594 398)"/>`;
  s += bidang("M812 300C776 312 740 336 716 356C740 372 760 392 764 408L868 372Z", kulitB);
  // Cincin di jari manis
  s += goresan("M640 543L620 581", w.melati, 13) + goresan("M646 546L626 584", w.melatiTeduh, 4);
  return s;
}

/* ---------- Janur ---------- */
function janur(): string {
  const kuning = campur(campur(w.kuncup, w.melati, 0.55), w.merahMuda, 0.15);
  let s = kotak(800, 1000, w.merahMuda) + `<circle cx="450" cy="430" r="300" fill="${w.marun}"/>`;
  // Lengkung bambu: titik di kurva Bezier kubik
  const p = [[130, 1010], [100, 420], [250, 20], [600, 230]];
  const titik = (t: number) => {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]);
  };
  const helai = (x: number, y: number, putar: number, pj: number) =>
    `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})rotate(${putar.toFixed(1)})"><path d="M-9 0C-15 ${pj * 0.4} -9 ${pj * 0.8} 0 ${pj}C11 ${pj * 0.8} 15 ${pj * 0.4} 9 0Z" fill="${hijauMuda}"/><path d="M0 0V${pj}C11 ${pj * 0.8} 15 ${pj * 0.4} 9 0Z" fill="${w.kuncup}"/></g>`;
  for (let i = 0; i <= 22; i++) {
    const t = 0.16 + (i / 22) * 0.82;
    const [x, y] = titik(t);
    const pj = 120 + Math.sin(i * 2.3) * 22 + t * 60;
    s += helai(x, y, 26 - t * 18 + Math.sin(i) * 5, pj);
    if (i % 2 === 0) s += helai(x, y, -30 + t * 14, pj * 0.72);
  }
  s += goresan("M130 1010C100 420 250 20 600 230", campur(kuning, w.marun, 0.35), 20);
  s += goresan("M127 1010C97 418 248 16 598 226", kuning, 12);
  // Hiasan gantung di ujung
  s += goresan("M600 230V372", kuning, 5);
  for (let baris = 0; baris < 4; baris++)
    for (let i = 0; i <= 6; i++) {
      const sudut = (i - 3) * (17 - baris * 2.4);
      s += `<g transform="translate(600 ${360 + baris * 74})rotate(${sudut})"><path d="M0 0C-15 50 -13 105 0 ${152 - baris * 6}C13 105 15 50 0 0Z" fill="${i % 2 ? kuning : hijauMuda}" stroke="${w.kuncup}" stroke-width="2.5"/></g>`;
    }
  s += goresan("M600 660V812", kuning, 5);
  for (let i = 0; i < 9; i++) s += pakai("k1", 600, 690 + i * 15, i % 2 ? 34 : -34, 1.5);
  s += pakai("kt", 600, 822, 0, 1.7);
  for (let i = 0; i < 4; i++) s += pakai(i % 2 ? "b1" : "b3", 600, 366 + i * 74, i * 30, 1.9 - i * 0.12);
  return s;
}

/* ---------- Kain kawung ---------- */
function kain(): string {
  const sel = 160;
  let s = kotak(800, 1000, w.marun);
  let motif = "";
  s += `<g id="kw">${[45, 135, 225, 315]
    .map((sudut) => `<g transform="rotate(${sudut})"><ellipse cy="-57" rx="33" ry="50" fill="${w.melati}"/><path d="M0 -107C44 -100 44 -14 0 -7C20 -30 20 -84 0 -107Z" fill="${w.melatiTeduh}"/><path d="M0 -84V-34" stroke="${w.marun}" stroke-width="6" stroke-linecap="round"/></g>`)
    .join("")}<circle r="9" fill="${w.merahMuda}"/><path d="M80 -11L91 0L80 11L69 0ZM0 69L11 80L0 91L-11 80Z" fill="${w.kuncup}"/></g>`;
  for (let y = 0; y <= 1000 + sel; y += sel)
    for (let x = 0; x <= 800 + sel; x += sel)
      if (x + y > 0) motif += `<use href="#kw" x="${x}" y="${y}"/>`;
  s += motif;
  // Lipatan kain
  s += `<linearGradient id="lp"><stop stop-color="${w.marunTua}" stop-opacity=".62"/><stop offset=".35" stop-color="${w.marunTua}" stop-opacity="0"/><stop offset=".8" stop-color="${w.marunTua}" stop-opacity=".1"/><stop offset="1" stop-color="${w.marunTua}" stop-opacity=".45"/></linearGradient>`;
  for (const [a, b, c, d] of [[0, 210, -40, 190], [210, 470, 190, 480], [470, 640, 480, 610], [640, 820, 610, 840]])
    s += bidang(`M${a} 0H${b}C${b + 26} 330 ${d - 30} 660 ${d} 1000H${c}C${c - 30} 660 ${a + 26} 330 ${a} 0Z`, "url(#lp)");
  return s;
}

mkdirSync(new URL("../public/images/", import.meta.url), { recursive: true });
simpan("gedung", 1200, 800, gedung());
simpan("cincin", 800, 1000, cincin());
simpan("melati", 800, 1000, melati());
simpan("tangan", 1200, 800, tangan());
simpan("janur", 800, 1000, janur());
simpan("kain", 800, 1000, kain());
console.log("Ilustrasi selesai dibuat di public/images.");
