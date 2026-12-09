import { money, sign, profitClass } from "@/lib/format";

export default function SummaryCards({ user, holdings, stocks }) {
  let invested = 0, cost = 0;
  (holdings || []).forEach(h => {
    const price = stocks.find(s => s.symbol === h.symbol)?.price ?? h.avgPrice;
    invested += price * h.quantity;
    cost += h.avgPrice * h.quantity;
  });
  const pl = invested - cost;
  const plPct = cost ? (pl / cost) * 100 : 0;
  const count = (holdings || []).length;

  return (
    <section className="summary-cards">
      <div className="summary-card"><p>Portfolio value</p><h2>{money(user.cashBalance + invested)}</h2><small>Cash + holdings</small></div>
      <div className="summary-card"><p>Available cash</p><h2>{money(user.cashBalance)}</h2><small>Ready to invest</small></div>
      <div className="summary-card"><p>Invested value</p><h2>{money(invested)}</h2><small>{count} {count === 1 ? "position" : "positions"}</small></div>
      <div className="summary-card"><p>Total profit / loss</p><h2 className={profitClass(pl)}>{sign(pl)}{money(pl)}</h2><small>{sign(plPct)}{plPct.toFixed(2)}%</small></div>
    </section>
  );
}
