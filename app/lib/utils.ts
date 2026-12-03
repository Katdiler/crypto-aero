export const fmtUSD = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n < 1 ? 6 : 2,
  }).format(n);

export const fmtBig = (n: number) =>
  new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(n);

export const pctClass = (v: number) =>
  v >= 0 ? "text-emerald-700" : "text-rose-700";

export const pctSign = (v: number) => (v >= 0 ? "▲" : "▼");
