import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "./mongodb";
import User from "@/models/User";

const COOKIE = "ts_token";

// After login: put a signed token in an httpOnly cookie (JavaScript in the browser cannot read it).
export async function setLoginCookie(userId) {
  const token = jwt.sign({ id: String(userId) }, process.env.JWT_SECRET, { expiresIn: "7d" });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === "production"
  });
}

export async function clearLoginCookie() {
  (await cookies()).delete(COOKIE);
}

// Returns the logged-in user from the database, or null.
export async function getUser() {
  try {
    const token = (await cookies()).get(COOKIE)?.value;
    if (!token) return null;
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    await connectDB();
    return await User.findById(id);
  } catch {
    return null;
  }
}
