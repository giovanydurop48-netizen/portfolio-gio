import fotoSaya from "../assets/profil.jpeg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden px-6 pt-24"
    >
      {/* Cahaya Latar */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 -z-10 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto grid min-h-[calc(100vh-96px)] max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

        {/* BAGIAN KIRI */}
        <div className="max-w-2xl">

          {/* Status */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

            <span className="text-sm font-medium text-cyan-300">
              Terbuka untuk proyek pengembangan sistem
            </span>
          </div>

          {/* Judul */}
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Halo, saya{" "}
            <span className="text-cyan-400">
              Gio.
            </span>

            <br />

            <span className="text-white">
              Saya membangun
            </span>

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              sistem yang handal.
            </span>
          </h1>

          {/* Deskripsi */}
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            Saya adalah pengembang backend yang berfokus pada pembuatan
            sistem berbasis web menggunakan Laravel, PHP, dan MySQL.
            Saya membuat sistem yang terstruktur, aman, dan mudah
            dikembangkan.
          </p>

          {/* Tombol */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="group rounded-full bg-cyan-400 px-7 py-3.5 font-bold text-slate-950 shadow-lg shadow-cyan-400/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-cyan-400/30"
            >
              Lihat Proyek Saya

              <span className="ml-2 transition group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-full border border-slate-700 bg-white/[0.02] px-7 py-3.5 font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
            >
              Hubungi Saya
            </a>

          </div>

          {/* Media Sosial */}
          <div className="mt-9 flex items-center gap-6">

            <a
              href="#"
              className="text-sm text-slate-500 transition hover:text-cyan-400"
            >
              Instagram
            </a>

            <span className="h-1 w-1 rounded-full bg-slate-700" />

            <a
              href="#"
              className="text-sm text-slate-500 transition hover:text-cyan-400"
            >
              GitHub
            </a>

            <span className="h-1 w-1 rounded-full bg-slate-700" />

            <a
              href="#"
              className="text-sm text-slate-500 transition hover:text-cyan-400"
            >
              LinkedIn
            </a>

          </div>

          {/* Teknologi */}
          <div className="mt-10 flex flex-wrap gap-2">

            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-400">
              Laravel
            </span>

            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-400">
              PHP
            </span>

            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-400">
              MySQL
            </span>

            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-400">
              REST API
            </span>

          </div>
        </div>

        {/* BAGIAN KANAN - FOTO */}
        <div className="relative mx-auto w-full max-w-md">

          {/* Cahaya di belakang foto */}
          <div className="absolute inset-8 rounded-[3rem] bg-cyan-400/10 blur-3xl" />

          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-cyan-500/10 backdrop-blur">

            {/* Dekorasi */}
            <div className="mb-4 flex items-center justify-between px-2">

              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              </div>

              <span className="text-xs text-slate-600">
                gio.dev
              </span>

            </div>

            {/* Foto */}
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
              <img
                src={fotoSaya}
                alt="Foto Gio"
                className="h-[480px] w-full object-cover grayscale transition duration-700 hover:scale-105 hover:grayscale-0"
              />
            </div>

            {/* Kartu Informasi */}
            <div className="absolute -bottom-7 -left-7 rounded-2xl border border-white/10 bg-slate-900/95 px-6 py-4 shadow-2xl backdrop-blur">

              <div className="flex items-center gap-4">

                <div>
                  <p className="text-3xl font-black text-cyan-400">
                    3+
                  </p>

                  <p className="text-xs text-slate-400">
                    Proyek Selesai
                  </p>
                </div>

                <div className="h-10 w-px bg-white/10" />

                <div>
                  <p className="text-sm font-bold text-white">
                    Pengembang Backend
                  </p>

                  <p className="text-xs text-slate-500">
                    Sistem & Basis Data
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Kartu Teknologi */}
          <div className="absolute -right-5 top-16 rounded-xl border border-cyan-400/20 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur">

            <p className="text-xs text-slate-500">
              Teknologi Utama
            </p>

            <p className="mt-1 text-sm font-bold text-cyan-400">
              Laravel + PHP + MySQL
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;