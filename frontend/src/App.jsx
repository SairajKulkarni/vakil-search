import { Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-200 to-stone-300 text-neutral-900 font-sans flex flex-col">
      {/* ✅ Header */}
      <header className="flex justify-between items-center px-6 py-4 backdrop-blur-sm bg-white/70 shadow-sm border-b border-neutral-200 sticky top-0 z-10">
        <h1 className="text-xl font-bold tracking-tight">VakilConnect</h1>
        <Link
          to="/lawyers"
          className="text-sm px-4 py-2 border border-neutral-400 rounded-xl hover:bg-neutral-200 transition backdrop-blur"
        >
          Browse Lawyers
        </Link>
      </header>

      {/* ✅ Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-24">
        <div className="bg-white/70 backdrop-blur-md border border-neutral-300 rounded-3xl shadow-xl p-10 max-w-3xl">
          <h2 className="text-4xl font-bold leading-snug tracking-tight text-neutral-900">
            Discover and connect with trusted legal professionals
          </h2>
          <p className="mt-4 text-neutral-700 text-base">
            VakilConnect is your gateway to finding verified lawyers based on
            region, language, and expertise — simply and securely.
          </p>
          <Link
            to="/lawyers"
            className="mt-8 inline-block text-white bg-black hover:bg-neutral-800 px-6 py-3 rounded-full text-sm font-medium transition-transform hover:scale-105 active:scale-95"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* ✅ Features Section */}
      <section className="grid md:grid-cols-3 gap-6 px-6 py-12 max-w-5xl mx-auto">
        {[
          {
            title: "Verified Professionals",
            desc: "Only verified and experienced lawyers appear on our platform.",
          },
          {
            title: "Smart Filters",
            desc: "Search by language, expertise, or region to find your ideal match.",
          },
          {
            title: "Secure Connection",
            desc: "User privacy and data security are our top priority.",
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-md p-6 text-center"
          >
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-sm text-neutral-600">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* ✅ Redesigned Disclaimer */}
      <section className="max-w-3xl mx-auto bg-white/70 backdrop-blur-md rounded-xl border border-red-200 px-6 py-5 mt-12 mb-6 text-sm text-neutral-700 shadow-md flex items-start gap-3">
        <p className="text-sm leading-relaxed">
          <strong className="text-neutral-800">Disclaimer:</strong> VakilConnect
          is a legal discovery platform. We do not offer legal advice. Lawyer
          contact details are shared only after payment. We do not guarantee the
          outcome of any legal service.
        </p>
      </section>

      {/* ✅ Footer */}
      <footer className="text-xs text-neutral-500 text-center py-6">
        &copy; {new Date().getFullYear()} VakilConnect. Made with precision, not
        persuasion.
      </footer>
    </div>
  );
}

export default App;
