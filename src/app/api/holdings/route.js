import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import Holding from "@/models/Holding";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  return NextResponse.json(await Holding.find({ userId: user._id }).sort("symbol").lean());
}
