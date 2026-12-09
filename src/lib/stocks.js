import { connectDB } from "./mongodb";
import Stock from "@/models/Stock";

const BASE = [
  { symbol: "AAPL", name: "Apple Inc.", price: 17525 },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 35208 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 20104 },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 11950 },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 15320 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 13890 },
  { symbol: "META", name: "Meta Platforms Inc.", price: 42150 }
];

const randomMove = () => 1 + (Math.random() - 0.5) * 0.01;   // up to ±0.5%

// Returns all stocks. If 4 seconds have passed since the last change, prices move once more.
export async function getStocks() {
  await connectDB();

  if ((await Stock.countDocuments()) === 0) {
    await Stock.insertMany(BASE.map(b => {
      const history = [b.price];
      for (let i = 1; i < 50; i++) history.unshift(Math.round(history[0] / randomMove()));
      return { ...b, history, updatedAt: new Date() };
    }));
  }

  const stocks = await Stock.find().sort("_id");
  const now = Date.now();
  for (const s of stocks) {
    if (now - s.updatedAt.getTime() >= 4000) {
      s.price = Math.max(1, Math.round(s.price * randomMove()));
      s.history.push(s.price);
      if (s.history.length > 50) s.history.shift();
      s.updatedAt = new Date(now);
      s.markModified("history");
      await s.save();
    }
  }
  return stocks.map(s => ({ symbol: s.symbol, name: s.name, price: s.price, history: s.history }));
}
