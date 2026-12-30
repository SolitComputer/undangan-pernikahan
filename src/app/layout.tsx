import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { undangan } from "@/data/undangan";
import { variabelGerak } from "@/tema/gerak";
import { kelasFont } from "@/tema/font";
import { variabelWarna, warna } from "@/tema/warna";
import "./globals.css";

const { situs, isDemo } = undangan;

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: situs.judul,
  description: situs.deskripsi,
  alternates: { canonical: "/" },
  robots: isDemo ? { index: false, follow: false } : undefined,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title: situs.judul,
    description: situs.deskripsi,
    images: [
      { url: "/og.png", width: 1200, height: 630, type: "image/png", alt: situs.judul },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  // Nomor rekening jangan diubah menjadi tautan telepon.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: warna.malam };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={kelasFont} style={{ ...variabelWarna, ...variabelGerak }}>
      <body>{children}</body>
    </html>
  );
}
