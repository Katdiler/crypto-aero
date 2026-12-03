export default function Header() {
  return (
    <header className="relative glass px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-300 to-emerald-300 shadow-aero flex items-center justify-center text-xl">
          💧
        </div>
        <div>
          <h1 className="text-2xl font-bold text-aero-deep tracking-tight">
            CryptoAero
          </h1>
          <p className="text-xs text-aero-deep/70">
            Análisis cristalino del mercado
          </p>
        </div>
      </div>
      <nav className="flex gap-2">
        <button className="btn-aero px-4 py-2 rounded-full text-sm">Mercado</button>
        <button className="btn-aero px-4 py-2 rounded-full text-sm opacity-80">
          Portafolio
        </button>
      </nav>
    </header>
  );
}
