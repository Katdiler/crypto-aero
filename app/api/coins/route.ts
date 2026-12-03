import { NextResponse } from "next/server";

export const runtime = "edge";
export const revalidate = 60; // cache 1 min

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const vs = searchParams.get("vs") || "usd";
  const per = searchParams.get("per_page") || "30";
  const page = searchParams.get("page") || "1";

  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${vs}&order=market_cap_desc&per_page=${per}&page=${page}&sparkline=true&price_change_percentage=24h`;

  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: "fetch failed" }, { status: 500 });
  }
}
