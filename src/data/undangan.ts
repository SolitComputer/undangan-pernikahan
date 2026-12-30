import type { Undangan } from "./tipe";

/** SEMUA ISI UNDANGAN ADA DI SINI. Untuk pasangan lain, cukup ganti berkas ini. */
export const undangan: Undangan = {
  isDemo: true,

  situs: {
    // Ganti dengan alamat asli sebelum build, supaya pratinjau WhatsApp muncul.
    url: "https://undangan.example.com",
    judul: "Undangan Pernikahan Raka & Laras",
    deskripsi:
      "Sabtu, 12 Juni 2027 di Depok. Kami menantikan kehadiran dan doa baik Anda.",
  },

  tampilkan: {
    mempelai: true,
    acara: true,
    cerita: true,
    galeri: true,
    konfirmasi: true,
    ucapan: true,
    kado: true,
    penutup: true,
  },

  zonaWaktu: { iana: "Asia/Jakarta", selisih: "+07:00", singkatan: "WIB" },

  sampul: {
    pengantar: "Undangan pernikahan",
    sapaanTamu: "Kepada Yth.",
    tamuBawaan: "Tamu undangan",
  },

  mempelai: {
    pembuka:
      "Dengan penuh syukur, kami mengundang Bapak, Ibu, dan Saudara sekalian untuk hadir di hari pernikahan kami.",
    // Opsional, untuk ayat atau kutipan. Biarkan kosong kalau tidak dipakai.
    kutipan: { teks: "", sumber: "" },
    pasangan: [
      {
        panggilan: "Raka",
        namaLengkap: "Raka Aditya Wibisono",
        keterangan: "Putra dari",
        orangTua: "Bapak Hendra Wibisono dan Ibu Ratna Kusumawati",
      },
      {
        panggilan: "Laras",
        namaLengkap: "Larasati Ayu Prameswari",
        keterangan: "Putri dari",
        orangTua: "Bapak Bambang Suryadi dan Ibu Endang Lestari",
      },
    ],
  },

  acara: {
    judul: "Hari bahagia kami",
    daftar: [
      {
        id: "akad",
        label: "Akad nikah",
        tanggal: "2027-06-12",
        mulai: "09:00",
        tempat: "Graha Melati Wening",
        alamat: "Jalan Contoh No. 12, Depok, Jawa Barat",
        petaUrl:
          "https://www.google.com/maps/search/?api=1&query=Depok%2C+Jawa+Barat",
      },
      {
        id: "resepsi",
        label: "Resepsi",
        tanggal: "2027-06-12",
        mulai: "11:00",
        selesai: "14:00",
        tempat: "Graha Melati Wening",
        alamat: "Jalan Contoh No. 12, Depok, Jawa Barat",
        petaUrl:
          "https://www.google.com/maps/search/?api=1&query=Depok%2C+Jawa+Barat",
      },
    ],
    hitungMundur: {
      tampil: true,
      saatBerlangsung: "Hari ini harinya. Sampai bertemu di tempat acara.",
      setelahSelesai:
        "Acara kami telah selesai. Terima kasih atas kehadiran dan doa baik Anda.",
    },
  },

  // Paling banyak 3 momen yang ditampilkan.
  cerita: {
    judul: "Cerita kami",
    momen: [
      {
        waktu: "2021",
        judul: "Bertemu di perpustakaan",
        cerita:
          "Kami mencari buku yang sama, dan hanya tersisa satu. Akhirnya dibaca bergantian.",
      },
      {
        waktu: "2024",
        judul: "Saling mengenal keluarga",
        cerita:
          "Makan siang pertama yang canggung berubah menjadi kebiasaan setiap hari Minggu.",
      },
      {
        waktu: "2026",
        judul: "Lamaran",
        cerita:
          "Di teras rumah Laras, disaksikan keluarga dekat, kami sepakat melangkah bersama.",
      },
    ],
  },

  // Untuk foto asli: taruh berkas di public/images, lalu ganti src, alt, dan ukurannya.
  galeri: {
    judul: "Galeri",
    foto: [
      {
        src: "/images/gedung.svg",
        alt: "Ilustrasi gedung acara beratap joglo",
        keterangan: "Tempat kami menyambut Anda",
        lebar: 1200,
        tinggi: 800,
        penuh: true,
      },
      {
        src: "/images/cincin.svg",
        alt: "Ilustrasi sepasang cincin di atas bantalan bunga melati",
        keterangan: "Sepasang cincin",
        lebar: 800,
        tinggi: 1000,
        penuh: false,
      },
      {
        src: "/images/melati.svg",
        alt: "Ilustrasi setangkai melati yang mekar",
        keterangan: "Melati untuk hari itu",
        lebar: 800,
        tinggi: 1000,
        penuh: false,
      },
      {
        src: "/images/tangan.svg",
        alt: "Ilustrasi dua tangan yang saling menggenggam",
        keterangan: "Berjalan bersama",
        lebar: 1200,
        tinggi: 800,
        penuh: true,
      },
      {
        src: "/images/janur.svg",
        alt: "Ilustrasi janur melengkung dengan hiasan melati",
        keterangan: "Janur di gerbang",
        lebar: 800,
        tinggi: 1000,
        penuh: false,
      },
      {
        src: "/images/kain.svg",
        alt: "Ilustrasi kain batik bermotif kawung",
        keterangan: "Kain kawung",
        lebar: 800,
        tinggi: 1000,
        penuh: false,
      },
    ],
  },

  konfirmasi: {
    judul: "Konfirmasi hadir",
    pengantar: "Kabar dari Anda membantu kami menyiapkan tempat terbaik.",
    // ISI NOMOR WHATSAPP PENERIMA DI SINI, contoh: "6281200000000".
    // Selama kosong, formulir tetap tampil dengan pesan bahwa nomor belum diisi.
    nomorWhatsapp: "6285817692891",
    maksimalTamu: 4,
  },

  ucapan: {
    judul: "Ucapan dan doa",
    pengantar: "Tinggalkan pesan untuk kami berdua.",
    // Ucapan fiktif untuk contoh. Kosongkan ([]) untuk undangan asli.
    contoh: [
      {
        nama: "Keluarga Pak Darmawan",
        pesan: "Selamat, Raka dan Laras. Semoga rumah tangganya selalu teduh.",
      },
      {
        nama: "Nadia",
        pesan: "Ikut bahagia untuk kalian. Sampai ketemu di hari H!",
      },
    ],
  },

  kado: {
    judul: "Tanda kasih",
    pengantar:
      "Kehadiran Anda sudah lebih dari cukup. Jika ingin mengirim tanda kasih, Anda bisa melalui rekening berikut.",
    rekening: [
      {
        bank: "Bank Mandiri",
        nomor: "0001234567890",
        atasNama: "Raka Aditya Wibisono",
        contoh: true,
      },
      {
        bank: "BCA",
        nomor: "0001234567",
        atasNama: "Larasati Ayu Prameswari",
        contoh: true,
      },
    ],
  },

  penutup: {
    judul: "Sampai bertemu",
    pesan:
      "Merupakan kebahagiaan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.",
    salam: "Kami yang berbahagia,",
  },

  // Taruh berkas musik di public/audio dengan nama ini. Selama berkasnya belum
  // ada, tombol musik tidak tampil.
  musik: { src: "/audio/musik.mp3" },

  footer: "Undangan contoh. Nama dan acara di halaman ini fiktif.",
};
