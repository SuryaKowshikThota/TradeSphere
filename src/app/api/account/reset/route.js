import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { START_CASH } from "@/lib/constants";
import Holding from "@/models/Holding";
import Transaction from "@/models/Transaction";

export async function POST() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  await Holding.deleteMany({ userId: user._id });
  await Transaction.deleteMany({ userId: user._id });
  user.cashBalance = START_CASH;
  await user.save();
  return NextResponse.json({ ok: true });
}
