import { NextResponse } from "next/server";

export const runtime = "edge";
export const revalidate = 120;

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const url = `https://api.coingecko.com/api/v3/coins/${params.id}/market_chart?vs_currency=usd&days=7`;
  try {
    const res = await fetch(url, { next: { revalidate: 120 } });
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "fetch failed" }, { status: 500 });
  }
}
