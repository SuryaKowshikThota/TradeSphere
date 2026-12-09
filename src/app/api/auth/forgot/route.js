import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request) {
  const { email } = await request.json();
  await connectDB();
  const user = await User.findOne({ email: (email || "").trim().toLowerCase() });
  if (!user) return NextResponse.json({ error: "No account found with this email." }, { status: 404 });

  const code = String(Math.floor(100000 + Math.random() * 900000));
  user.resetCodeHash = await bcrypt.hash(code, 8);          // only a hash of the code is saved
  user.resetExpires = new Date(Date.now() + 10 * 60 * 1000); // valid for 10 minutes
  await user.save();

  // A real site would EMAIL the code (for example with Nodemailer).
  // There is no email service here, so the code is returned for the demo.
  return NextResponse.json({ ok: true, demoCode: code });
}
