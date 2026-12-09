import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { setLoginCookie } from "@/lib/auth";
import { DEMO } from "@/lib/constants";
import User from "@/models/User";

export async function POST(request) {
  const body = await request.json();
  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";

  await connectDB();
  let user = await User.findOne({ email });

  // The demo account is created the first time it is used.
  if (!user && email === DEMO.email && password === DEMO.password) {
    user = await User.create({ name: DEMO.name, email, passwordHash: await bcrypt.hash(password, 10) });
  }
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }
  await setLoginCookie(user._id);
  return NextResponse.json({ ok: true });
}
