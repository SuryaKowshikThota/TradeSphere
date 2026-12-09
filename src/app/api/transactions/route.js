import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import Transaction from "@/models/Transaction";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  return NextResponse.json(await Transaction.find({ userId: user._id }).sort({ createdAt: -1 }).limit(100).lean());
}
