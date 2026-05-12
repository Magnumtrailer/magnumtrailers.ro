import { useState } from "react";
import { motion } from "framer-motion";

export default function MagnumTrailersWebsite() {
  const [page, setPage] = useState("home");

  const Nav = () => (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-white sticky top-0 z-50">
      <div className="text-xl font-bold tracking-widest cursor-pointer" onClick={() => setPage("home")}>
        MAGNUM <span className="text-red-600">TRAILERS</span>
      </div>

      <nav className="hidden md:flex gap-6 text-sm font-medium">
        <button onClick={() => setPage("home")}>Acasă</button>
        <button onClick={() => setPage("produse")}>Produse</button>
        <button onClick={() => setPage("branduri")}>Branduri</button>
        <button onClick={() => setPage("despre")}>Despre</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </nav>

      <button className="bg-red-600 text-white px-4 py-2 text-sm rounded">
        Cere ofertă
      </button>
    </header>
  );

  const Home = () => (
    <div>
      <section className="bg-zinc-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold">
              Remorci profesionale pentru transport auto
            </h1>
            <p className="mt-4 text-zinc-300">
              Dealer autorizat remorci premium pentru utilizare intensă și profesională.
            </p>

            <div className="mt-6 flex gap-4">
              <button className="bg-red-600 px-5 py-3 rounded">Vezi stocul</button>
              <button className="border border-white px-5 py-3 rounded">Contact</button>
            </div>
          </motion.div>

          <div className="bg-zinc-800 h-64 md:h-96 rounded-xl flex items-center justify-center">
            Imagine premium remorcă
          </div>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto grid md:grid-cols-4 gap-6 text-center">
        {[
          "Livrare rapidă",
          "Omologare UE",
          "Garanție oficială",
          "Consultanță tehnică",
        ].map((i) => (
          <div key={i} className="border p-6 rounded-lg">{i}</div>
        ))}
      </section>
    </div>
  );

  const Produse = () => (
    <div className="p-10 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Produse</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          "Remorci auto",
          "Platforme auto",
          "Basculabile",
          "Închise",
          "Utilitare",
          "Accesorii",
        ].map((p) => (
          <div key={p} className="border p-6 rounded-xl shadow">
            <h3 className="font-semibold">{p}</h3>
            <p className="text-sm text-zinc-500 mt-2">
              Soluții profesionale de transport
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const Branduri = () => (
    <div className="p-10 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-10">Branduri partenere</h2>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="border p-10 rounded-xl">TA-NO</div>
        <div className="border p-10 rounded-xl">TOMPLAN</div>
      </div>
    </div>
  );

  const Despre = () => (
    <div className="p-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Despre Magnum Trailers</h2>
      <p className="text-zinc-600">
        Magnum Trailers este un dealer specializat în remorci profesionale pentru
        transport auto și utilitar, oferind echipamente robuste și certificate
        pentru utilizare intensă în România.
      </p>
    </div>
  );

  const Contact = () => (
    <div className="p-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <div className="space-y-3">
        <p>Email: office@magnumtrailers.ro</p>
        <p>Telefon: +40 XXX XXX XXX</p>
        <p>Program: Luni–Vineri</p>
      </div>

      <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded">
        Trimite cerere ofertă
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {page === "home" && <Home />}
      {page === "produse" && <Produse />}
      {page === "branduri" && <Branduri />}
      {page === "despre" && <Despre />}
      {page === "contact" && <Contact />}

      <footer className="bg-zinc-900 text-white p-10 text-sm mt-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div>
            <p className="font-bold">MAGNUM TRAILERS</p>
            <p className="text-zinc-400">Remorci profesionale România</p>
          </div>
          <div>
            <p>Email: office@magnumtrailers.ro</p>
            <p>Telefon: +40 XXX XXX XXX</p>
          </div>
          <div>
            <p>© 2026 Magnum Tools SRL</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
