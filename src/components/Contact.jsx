function Contact() {
  const kontak = [
    {
      nama: "Instagram",
      keterangan: "Hubungi saya melalui Instagram",
      link: "https://www.instagram.com/gitoferi/",
      ikon: "◎",
    },
    {
      nama: "WhatsApp",
      keterangan: "Kirim pesan melalui WhatsApp",
      link: "https://wa.me/6282313352945",
      ikon: "◉",
    },
    {
      nama: "Email",
      keterangan: "Kirim pesan melalui email",
      link: "mailto:giovany.durop48@smk.belajar.id",
      ikon: "✉",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24"
    >
      {/* Cahaya Latar */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="mx-auto max-w-5xl">

        {/* Judul */}
        <div className="text-center">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
            Kontak
          </p>

          <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">
            Mari Terhubung.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            Jika ingin berdiskusi, bekerja sama, atau mengetahui lebih
            lanjut tentang proyek saya, silakan hubungi saya melalui
            salah satu kontak berikut.
          </p>

        </div>

        {/* Pilihan Kontak */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">

          {kontak.map((item) => (
            <a
              key={item.nama}
              href={item.link}
              target={
                item.nama === "Email"
                  ? undefined
                  : "_blank"
              }
              rel={
                item.nama === "Email"
                  ? undefined
                  : "noopener noreferrer"
              }
              className="group rounded-3xl border border-white/10 bg-slate-900/70 p-7 text-center backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:shadow-xl hover:shadow-cyan-500/10"
            >

              {/* Ikon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-2xl text-cyan-400 transition duration-300 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950">
                {item.ikon}
              </div>

              {/* Nama */}
              <h3 className="mt-5 text-xl font-bold text-white">
                {item.nama}
              </h3>

              {/* Keterangan */}
              <p className="mt-2 text-sm leading-6 text-slate-500 group-hover:text-slate-400">
                {item.keterangan}
              </p>

              {/* Tombol */}
              <div className="mt-5 text-sm font-bold text-cyan-400">
                Hubungi Saya →
              </div>

            </a>
          ))}

        </div>

        {/* Penutup */}
        <div className="mt-14 text-center">

          <p className="text-sm text-slate-600">
            Saya akan dengan senang hati menerima pesan dan kesempatan
            untuk bekerja sama.
          </p>

        </div>

      </div>
    </section>
  );
}

export default Contact;