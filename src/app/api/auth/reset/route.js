import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request) {
  const { email, code, newPassword } = await request.json();
  if (!newPassword || newPassword.length < 6) return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });

  await connectDB();
  const user = await User.findOne({ email: (email || "").trim().toLowerCase() });
  const valid = user && user.resetCodeHash && user.resetExpires > new Date() && await bcrypt.compare(String(code), user.resetCodeHash);
  if (!valid) return NextResponse.json({ error: "That code is not correct or has expired." }, { status: 400 });

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.resetCodeHash = undefined;
  user.resetExpires = undefined;
  await user.save();
  return NextResponse.json({ ok: true });
}
