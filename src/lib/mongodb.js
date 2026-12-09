import mongoose from "mongoose";

// Keep one connection and reuse it (Next.js reloads files often in development).
const cache = global.mongooseCache || (global.mongooseCache = { conn: null, promise: null });

export async function connectDB() {
  if (cache.conn) return cache.conn;
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing in .env.local");
  cache.promise = cache.promise || mongoose.connect(process.env.MONGODB_URI);
  cache.conn = await cache.promise;
  return cache.conn;
}
