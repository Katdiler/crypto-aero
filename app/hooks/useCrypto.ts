"use client";
import { useEffect, useState, useMemo } from "react";
import type { Coin } from "../lib/types";

export function useCrypto() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("bitcoin");

  const load = () => {
    setLoading(true);
    fetch("/api/coins?per_page=30")
      .then((r) => r.json())
      .then((d) => {
        setCoins(Array.isArray(d) ? d : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    load();
    const id = setInterval(load, 60_000); // refresco ligero
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    if (!query) return coins;
    const q = query.toLowerCase();
    return coins.filter(
      (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
    );
  }, [coins, query]);

  const stats = useMemo(() => {
    if (!coins.length) return null;
    const totalCap = coins.reduce((a, c) => a + c.market_cap, 0);
    const totalVol = coins.reduce((a, c) => a + c.total_volume, 0);
    const gainers = coins.filter((c) => c.price_change_percentage_24h > 0).length;
    const top = coins[0];
    return { totalCap, totalVol, gainers, top };
  }, [coins]);

  return { coins: filtered, loading, query, setQuery, selected, setSelected, stats };
}
