import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { getStocks } from "@/lib/stocks";
import { money } from "@/lib/format";
import Holding from "@/models/Holding";
import Transaction from "@/models/Transaction";

const fail = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request) {
  const user = await getUser();
  if (!user) return fail("Please log in.", 401);

  const { symbol, type, quantity } = await request.json();
  const qty = Number(quantity);
  if (!["BUY", "SELL"].includes(type)) return fail("Invalid trade type.");
  if (!Number.isInteger(qty) || qty < 1) return fail("Enter a whole number of 1 or more.");

  // The price always comes from the database, never from the browser.
  const stock = (await getStocks()).find(s => s.symbol === symbol);
  if (!stock) return fail("Unknown stock.", 404);
  const total = stock.price * qty;
  const holding = await Holding.findOne({ userId: user._id, symbol });

  if (type === "BUY") {
    if (user.cashBalance < total) return fail("Not enough virtual cash for that quantity.");
    user.cashBalance -= total;
    if (holding) {
      holding.avgPrice = (holding.avgPrice * holding.quantity + total) / (holding.quantity + qty);
      holding.quantity += qty;
      await holding.save();
    } else {
      await Holding.create({ userId: user._id, symbol, quantity: qty, avgPrice: stock.price });
    }
  } else {
    if (!holding || holding.quantity < qty) return fail("You don't own that many shares.");
    user.cashBalance += total;
    holding.quantity -= qty;
    if (holding.quantity === 0) await holding.deleteOne(); else await holding.save();
  }

  await user.save();
  await Transaction.create({ userId: user._id, type, symbol, quantity: qty, price: stock.price, total });
  return NextResponse.json({
    ok: true,
    message: `${type === "BUY" ? "Bought" : "Sold"} ${qty} share(s) of ${symbol} at ${money(stock.price)}.`
  });
}
