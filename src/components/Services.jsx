import { services } from "../data";

function Services() {
  return (
    <section
      id="services"
      className="bg-slate-900/40 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
          Services
        </p>

        <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">
           yang Bisa Saya Lakukan.
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {services.map((service) => (
            <div
              key={service.id}
              className="group rounded-3xl border border-white/10 bg-slate-950 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
            >

              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-2xl text-cyan-400">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-white">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {service.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;
