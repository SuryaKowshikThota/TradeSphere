import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { setLoginCookie } from "@/lib/auth";
import User from "@/models/User";

export async function POST(request) {
  const { name, email, password } = await request.json();
  if (!name?.trim() || !email?.trim()) return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  if (!password || password.length < 6) return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });

  await connectDB();
  if (await User.findOne({ email: email.trim().toLowerCase() })) {
    return NextResponse.json({ error: "An account with this email already exists. Log in instead." }, { status: 409 });
  }
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
  await setLoginCookie(user._id);
  return NextResponse.json({ ok: true });
}
