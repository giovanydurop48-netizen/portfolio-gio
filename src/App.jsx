import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>

      <footer className="border-t border-white/10 bg-slate-950 px-6 py-8 text-center">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Siti Rahmawati. All rights reserved.
        </p>

        <p className="mt-2 text-xs text-slate-600">
          Built with React & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}

export default App;
