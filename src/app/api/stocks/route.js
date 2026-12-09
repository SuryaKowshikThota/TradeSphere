import { NextResponse } from "next/server";
import { getStocks } from "@/lib/stocks";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getStocks());
}
