"use client";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CryptoTable from "./components/CryptoTable";
import CryptoChart from "./components/CryptoChart";
import StatsCard from "./components/StatsCard";
import AeroBackground from "./components/AeroBackground";
import { useCrypto } from "./hooks/useCrypto";
import { fmtBig, fmtUSD } from "./lib/utils";

export default function Home() {
  const { coins, loading, setQuery, selected, setSelected, stats } = useCrypto();

  return (
    <main className="relative min-h-screen px-4 md:px-8 py-6 space-y-6 max-w-7xl mx-auto">
      <AeroBackground />
      <Header />

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard
          icon="💰"
          accent="sky"
          label="Cap. Total"
          value={stats ? fmtBig(stats.totalCap) : "—"}
        />
        <StatsCard
          icon="📊"
          accent="leaf"
          label="Volumen 24h"
          value={stats ? fmtBig(stats.totalVol) : "—"}
        />
        <StatsCard
          icon="🚀"
          accent="sun"
          label="Ganadoras"
          value={stats ? `${stats.gainers}/${coins.length || 30}` : "—"}
        />
        <StatsCard
          icon="👑"
          accent="pink"
          label="Líder"
          value={stats ? stats.top.name : "—"}
        />
      </section>

      {/* Búsqueda */}
      <SearchBar onSearch={setQuery} />

      {/* Tabla */}
      <CryptoTable
        coins={coins}
        loading={loading}
        onSelect={setSelected}
        selected={selected}
      />

      {/* Gráfico */}
      {selected && <CryptoChart coinId={selected} />}

      <footer className="text-center text-xs text-aero-deep/60 pt-4 pb-2">
        Datos de CoinGecko · Estética Frutiger Aero · Hecho con 💧
      </footer>
    </main>
  );
}
