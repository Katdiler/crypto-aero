"use client";
import { useState } from "react";

export default function SearchBar({
  onSearch,
}: {
  onSearch: (q: string) => void;
}) {
  const [q, setQ] = useState("");
  return (
    <div className="relative">
      <input
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          onSearch(e.target.value);
        }}
        placeholder="🔍 Buscar criptomoneda..."
        className="glass w-full pl-5 pr-4 py-3 text-aero-deep placeholder:text-aero-deep/50 outline-none focus:ring-2 focus:ring-sky-300 transition"
      />
    </div>
  );
}
