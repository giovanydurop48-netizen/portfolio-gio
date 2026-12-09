import hewan from "./assets/hewan.png";
import memo from "./assets/memo.png";
import admin from "./assets/admin.png";
import mtk from "./assets/mtk.png";
import sejara from "./assets/sejara.png";
import disiplin from "./assets/disiplin.png";

export const services = [
  {
    id: 1,
    icon: "⌘",
    title: "Web Development",
    description:
      "Membangun website modern, cepat, responsive, dan mudah dikembangkan menggunakan teknologi terbaru.",
  },

  {
    id: 2,
    icon: "✦",
    title: "UI/UX Design",
    description:
      "Membuat interface yang clean, modern, intuitif, dan nyaman digunakan oleh pengguna.",
  },

  {
    id: 3,
    icon: "◫",
    title: "Responsive Design",
    description:
      "Memastikan website dapat tampil dengan baik pada desktop, tablet, dan smartphone.",
  },
];


export const projects = [


  {
    id: 1,
    title: "Penitipan Hewan",
    category: "Web Penitipan Hewan",
    description:
      "Website untuk penitipan hewan modern dengan tampilan clean dan fokus pada user experience.",
    image: hewan,
    tech: ["Laravel", "PHP", "MySQL"],
  },
  {

  id: 2,
  title: "Sitem Memo Laboratorium",
  categori: "wab Sistem Memo Laboratorium",
  description:
  "Web ini untuk memobuat Memo untuk kegiatan belajar tamahan di Laboratorium",
  image: memo,
  tech: ["Laravel", "PHP","MySQL"],
  link: "http://sistem-memo.test/" 
  },

  {
    id: 3,
    title: "Sistem infomasi keuangan",
    category: "Web Sistem Informasi Keuangan",
    description:
      "Website untuk mengelola keuangan dengan fitur laporan dan analisis keuangan.",
      image: admin,
      tech: ["Laravel", "php", "MySQL"],

  },

  { 
    id: 4,
    title: "sistem belajar matematika",
    category: "Web Sistem Belajar Matematika",
    description:
    "sistem untuk belajar matematika dengan fitur latihan soal dan pembahasan.",
      image: mtk,
      tech: ["react"],

  },

  {
    id: 5,
    title: "sistem belajar sejarah",
    category: "Web Sistem Belajar Sejarah",
    description:
    "sistem untuk belajar sejarah dengan fitur latihan soal dan pembahasan.",
      image: sejara,
      tech: ["Prototype React"],
  },

  {
    id: 6,
    title: "Sistem disiplin waktu siswa",
    category: "sistem disiplin waktu siswa",
    description:
    "sistem untuk mengelola disiplin waktu siswa dengan fitur absensi dan laporan.",
      image: disiplin,
      tech: ["React, Tailwind CSS"],
  },
];