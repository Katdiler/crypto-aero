"use client";
import { useEffect, useState } from "react";
import type { ChartPoint } from "../lib/types";

export default function CryptoChart({ coinId }: { coinId: string }) {
  const [points, setPoints] = useState<ChartPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/chart/${coinId}`)
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        const pts: ChartPoint[] = (d.prices || []).map(
          ([t, p]: [number, number]) => ({ t, p })
        );
        setPoints(pts);
        setLoading(false);
      })
      .catch(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [coinId]);

  if (loading)
    return (
      <div className="glass p-6 h-64 flex items-center justify-center text-aero-deep/60">
        Cargando gráfico...
      </div>
    );
  if (!points.length)
    return (
      <div className="glass p-6 h-64 flex items-center justify-center text-aero-deep/60">
        Sin datos
      </div>
    );

  const W = 800, H = 240, P = 20;
  const prices = points.map((p) => p.p);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;
  const up = prices[prices.length - 1] >= prices[0];

  const path = points
    .map((pt, i) => {
      const x = P + (i / (points.length - 1)) * (W - P * 2);
      const y = H - P - ((pt.p - min) / range) * (H - P * 2);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const area = `${path} L${W - P},${H - P} L${P},${H - P} Z`;

  return (
    <div className="relative glass p-4">
      <div className="flex items-center justify-between mb-2 px-2">
        <h3 className="font-semibold text-aero-deep">Precio — últimos 7 días</h3>
        <span
          className={`text-sm font-semibold ${
            up ? "text-emerald-700" : "text-rose-700"
          }`}
        >
          {up ? "▲ Tendencia alcista" : "▼ Tendencia bajista"}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-56">
        <defs>
          <linearGradient id="gFill" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={up ? "#10b981" : "#f43f5e"}
              stopOpacity="0.45"
            />
            <stop
              offset="100%"
              stopColor={up ? "#10b981" : "#f43f5e"}
              stopOpacity="0"
            />
          </linearGradient>
          <linearGradient id="gLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={up ? "#059669" : "#e11d48"} />
            <stop offset="100%" stopColor={up ? "#10b981" : "#f43f5e"} />
          </linearGradient>
        </defs>
        {/* Grid */}
        {[0.25, 0.5, 0.75].map((r) => (
          <line
            key={r}
            x1={P}
            x2={W - P}
            y1={P + r * (H - P * 2)}
            y2={P + r * (H - P * 2)}
            stroke="rgba(30,95,140,0.15)"
            strokeDasharray="4 4"
          />
        ))}
        <path d={area} fill="url(#gFill)" />
        <path
          d={path}
          fill="none"
          stroke="url(#gLine)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
