import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menu = [
    {
      name: "Beranda",
      link: "#home",
    },
    {
      name: "Tentang",
      link: "#about",
    },
    {
      name: "Layanan",
      link: "#services",
    },
    {
      name: "Proyek",
      link: "#projects",
    },
    {
      name: "Kontak",
      link: "#contact",
    },
  ];

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-black tracking-tight"
        >
          Gio<span className="text-cyan-400">.</span>
        </a>

        {/* Menu Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {menu.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Tombol Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg border border-white/10 px-3 py-2 text-white md:hidden"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="border-t border-white/10 bg-slate-950 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {menu.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setIsOpen(false)}
                className="text-slate-300 transition hover:text-cyan-400"
              >
                {item.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-cyan-400 px-5 py-3 text-center font-bold text-slate-950"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;