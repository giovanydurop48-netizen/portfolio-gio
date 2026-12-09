import { useEffect, useState } from "react";
import hewanImage from "../assets/hewan.png";
import memoImage from "../assets/memo.png";
import adminImage from "../assets/admin.png";
import mtkImage from "../assets/mtk.png";
import sejaraImage from "../assets/sejara.png";
import disiplinImage from "../assets/disiplin.png";

const fallbackProjects = [
  {
    id: 1,
    category: "Sistem Informasi",
    title: "Sistem Informasi Pendataan Hewan",
    description:
      "Aplikasi manajemen data hewan ternak dan peliharaan berbasis web secara terstruktur.",
    image: "hewan",
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    demo_url: "",
  },
  {
    id: 2,
    category: "Aplikasi Web",
    title: "Sistem Memo & Disposisi Digital",
    description:
      "Sistem pengelolaan surat masuk, memo internal, dan pelacakan status disposisi secara real-time untuk mempercepat alur administrasi.",
    image: "memo",
    tech: ["Laravel", "PHP", "MySQL", "JavaScript"],
    demo_url: "",
  },
  {
    id: 3,
    category: "Dashboard Admin",
    title: "Admin Panel & Data Produk",
    description:
      "Dashboard administrator lengkap dengan fitur autentikasi dan CRUD untuk mengelola konten proyek secara dinamis.",
    image: "admin",
    tech: ["Laravel", "React", "REST API", "MySQL"],
    demo_url: "",
  },

  {
    id: 4,
    category: "Sistem Belajar Matematika",
    title: "Sistem Belajar Matematika",
    description:
      "Sistem untuk belajar matematika dengan fitur latihan soal dan pembahasan.",
    image: "mtk",
    tech: ["React"],
  },

  {
    id: 5,
    category: "Sistem sejara",
    title: "Sistem sejara",
    description:
      "Sistem untuk belajar sejarah dengan fitur latihan soal dan pembahasan.",
    image: "sejara",
    tech: ["Prototype React"],
  },

  {
    id : 6,
    category: "Sistem disiplin waktu siswa",
    title: "Sistem disiplin waktu siswa",
    description:
      "Sistem untuk mengelola disiplin waktu siswa dengan fitur absensi dan laporan.",
    image: "disiplin",
    tech: ["React", "Tailwind CSS"],
  }
];

function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/projects")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API lokal tidak aktif");
        }
        return response.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setProjects(fallbackProjects);
        setLoading(false);
      });
  }, []);

  const categories = [
    "Semua",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Judul */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
              Proyek Saya
            </p>

            <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">
              Sistem yang Saya Bangun.
            </h2>

            <p className="mt-4 max-w-xl text-slate-400">
              Beberapa proyek sistem yang saya kerjakan menggunakan Laravel,
              PHP, MySQL, dan teknologi pendukung lainnya.
            </p>
          </div>

          {/* Filter */}
          {!loading && projects.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "bg-cyan-400 text-slate-950"
                      : "border border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 text-center text-slate-400">
            Memuat proyek...
          </div>
        )}

        {/* Daftar Proyek */}
        {!loading && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-500/5"
              >
                {/* Gambar */}
                <div className="overflow-hidden">
                  {project.image ? (
                    <img
                      src={
                        project.image === "hewan"
                          ? hewanImage
                          : project.image === "memo"
                            ? memoImage
                            : project.image === "admin"
                              ? adminImage
                            : project.image === "mtk"
                                ? mtkImage
                                :project.image
                                ?sejaraImage
                                  :project.image === "disiplinw"
                                    ? disiplinImage
                                :null
                      }
                      alt={project.title}
                      className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-52 w-full items-center justify-center bg-slate-800">
                      <span className="text-sm font-semibold text-slate-500">
                        Preview Proyek
                      </span>
                    </div>
                  )}
                </div>

                {/* Isi */}
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {project.description}
                  </p>

                  {/* Teknologi */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech?.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-white/5 px-3 py-1 text-xs text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Tautan */}
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-block text-sm font-bold text-white transition hover:text-cyan-400"
                    >
                      Lihat Sistem →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;