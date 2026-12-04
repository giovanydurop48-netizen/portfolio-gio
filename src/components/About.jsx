function About() {
  return (
    <section
      id="about"
      className="border-t border-white/5 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
          About Me
        </p>

        <div className="mt-4 grid gap-12 lg:grid-cols-2">

          {/* Title */}
          <div>
            <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
             Mengubah Ide Menjadi Produk Digital yang Bermanfaat.
            </h2>

            <div className="mt-8 h-1 w-20 rounded-full bg-cyan-400" />
          </div>

          {/* Description */}
          <div className="space-y-5 leading-8 text-slate-400">

            <p>
              Saya adalah seorang developer yang tertarik pada frontend
              development dan UI/UX design.
            </p>

            <p>
              Saya suka mengubah sebuah ide menjadi website yang modern,
              profesional, responsive, dan mudah digunakan.
            </p>

            <p>
              Dalam setiap project saya selalu memperhatikan struktur
              component, clean code, responsive design, dan user experience.
            </p>

            {/* Skills */}
            <div className="grid grid-cols-3 gap-4 pt-6">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-xl font-bold text-white">
                  React
                </h3>
                <p className="mt-1 text-sm">
                  Frontend
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-xl font-bold text-white">
                  Tailwind
                </h3>
                <p className="mt-1 text-sm">
                  Styling
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-xl font-bold text-white">
                  JS
                </h3>
                <p className="mt-1 text-sm">
                  Logic
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
