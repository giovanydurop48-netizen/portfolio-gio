import fotoSaya from "../assets/minggu.jpeg";
function Hero() {
    
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">

        {/* Left */}
        <div>
          <div className="mb-6 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
            <span className="text-sm font-medium text-cyan-300">
              Available for Freelance Work
            </span>
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm{" "}
            <span className="text-cyan-400">
              Gio.
            </span>
            <br />
            I Build Digital Experiences.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Saya adalah seorang frontend developer yang membuat website
            modern, responsive, dan memiliki user experience yang menarik.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-cyan-400 px-7 py-3 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              View My Work →
            </a>

            <a
              href="#contact"
              className="rounded-full border border-slate-700 px-7 py-3 font-bold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
          </div>

          {/* Social */}
          <div className="mt-10 flex gap-5">
            <a
              href="#"
              className="text-sm text-slate-400 transition hover:text-cyan-400"
            >
              Instagram
            </a>

            <a
              href="#"
              className="text-sm text-slate-400 transition hover:text-cyan-400"
            >
              GitHub
            </a>

            <a
              href="#"
              className="text-sm text-slate-400 transition hover:text-cyan-400"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="mx-auto w-full max-w-md">
          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-500/10 backdrop-blur">

            <div className="overflow-hidden rounded-[1.5rem]">
              <img
                src={fotoSaya}
                alt="Foto saya"
                className="h-[450px] w-full object-cover grayscale transition duration-500 hover:grayscale-0"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 rounded-2xl border border-white/10 bg-slate-900 px-6 py-4 shadow-xl">
              <p className="text-3xl font-black text-cyan-400">
                3+
              </p>

              <p className="text-xs text-slate-400">
                Projects Completed
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
