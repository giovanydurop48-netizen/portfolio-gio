import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setIsSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="bg-slate-900/40 px-6 py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">

        {/* Left */}
        <div>

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
            Contact
          </p>

          <h2 className="mt-3 text-4xl font-black text-white sm:text-5xl">
            Let's Work Together.
          </h2>

          <p className="mt-5 max-w-lg leading-8 text-slate-400">
            Punya ide atau project yang ingin dibuat?
            Kirim pesan kepada saya dan mari diskusikan
            bagaimana kita bisa membuatnya menjadi nyata.
          </p>

          <div className="mt-8 space-y-4">

            <p className="text-slate-300">
              ✉ hello@portfolio.com
            </p>

            <p className="text-slate-300">
              📍 Indonesia
            </p>

            <p className="text-slate-300">
              💻 Available for Freelance
            </p>

          </div>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-slate-950 p-6 sm:p-8"
        >

          {/* Name */}
          <div>
            <label className="text-sm font-medium text-slate-300">
              Name
            </label>

            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nama kamu"
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          {/* Email */}
          <div className="mt-5">
            <label className="text-sm font-medium text-slate-300">
              Email
            </label>

            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          {/* Message */}
          <div className="mt-5">
            <label className="text-sm font-medium text-slate-300">
              Message
            </label>

            <textarea
              required
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Ceritakan project kamu..."
              className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Send Message
          </button>

          {/* Success */}
          {isSubmitted && (
            <div className="mt-4 rounded-xl bg-emerald-400/10 p-4 text-center text-sm text-emerald-400">
              ✓ Pesan berhasil dikirim!
            </div>
          )}

        </form>

      </div>
    </section>
  );
}

export default Contact;
