"use client";
import type { Coin } from "../lib/types";
import { fmtUSD, fmtBig, pctClass, pctSign } from "../lib/utils";

type Props = {
  coins: Coin[];
  loading: boolean;
  onSelect: (id: string) => void;
  selected: string;
};

export default function CryptoTable({ coins, loading, onSelect, selected }: Props) {
  if (loading)
    return (
      <div className="glass p-8 text-center text-aero-deep/60">
        Cargando mercado...
      </div>
    );

  return (
    <div className="glass overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-white/40 text-aero-deep/80 uppercase text-xs tracking-wide">
            <tr>
              <th className="text-left px-4 py-3">#</th>
              <th className="text-left px-4 py-3">Moneda</th>
              <th className="text-right px-4 py-3">Precio</th>
              <th className="text-right px-4 py-3">24h %</th>
              <th className="text-right px-4 py-3 hidden md:table-cell">
                Market Cap
              </th>
              <th className="text-right px-4 py-3 hidden lg:table-cell">
                Volumen
              </th>
              <th className="text-right px-4 py-3 hidden md:table-cell w-32">
                7d
              </th>
            </tr>
          </thead>
          <tbody>
            {coins.map((c) => {
              const up = c.price_change_percentage_24h >= 0;
              const spark = c.sparkline_in_7d?.price || [];
              const sMin = Math.min(...spark);
              const sMax = Math.max(...spark);
              const sRange = sMax - sMin || 1;
              const sparkPath = spark
                .map((p, i) => {
                  const x = (i / (spark.length - 1)) * 100;
                  const y = 30 - ((p - sMin) / sRange) * 28;
                  return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(" ");

              return (
                <tr
                  key={c.id}
                  onClick={() => onSelect(c.id)}
                  className={`border-t border-white/50 cursor-pointer transition hover:bg-sky-100/40 ${
                    selected === c.id ? "bg-sky-200/50" : ""
                  }`}
                >
                  <td className="px-4 py-3 text-aero-deep/70">
                    {c.market_cap_rank}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={c.image}
                        alt={c.name}
                        className="w-7 h-7 rounded-full"
                        loading="lazy"
                      />
                      <div>
                        <div className="font-semibold text-aero-deep">
                          {c.name}
                        </div>
                        <div className="text-xs text-aero-deep/60 uppercase">
                          {c.symbol}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-aero-deep">
                    {fmtUSD(c.current_price)}
                  </td>
                  <td className={`px-4 py-3 text-right font-semibold ${pctClass(c.price_change_percentage_24h)}`}>
                    {pctSign(c.price_change_percentage_24h)}{" "}
                    {Math.abs(c.price_change_percentage_24h).toFixed(2)}%
                  </td>
                  <td className="px-4 py-3 text-right text-aero-deep hidden md:table-cell">
                    {fmtBig(c.market_cap)}
                  </td>
                  <td className="px-4 py-3 text-right text-aero-deep hidden lg:table-cell">
                    {fmtBig(c.total_volume)}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <svg viewBox="0 0 100 30" className="w-28 h-8 ml-auto">
                      <path
                        d={sparkPath}
                        fill="none"
                        stroke={up ? "#059669" : "#e11d48"}
                        strokeWidth="1.5"
                      />
                    </svg>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
