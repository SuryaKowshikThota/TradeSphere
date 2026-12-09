import { money, sign, profitClass } from "@/lib/format";

export default function HoldingsTable({ holdings, stocks }) {
  return (
    <section className="dashboard-section" id="holdings">
      <div className="section-heading"><h2>My holdings</h2></div>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Stock</th><th className="align-right">Qty</th><th className="align-right">Avg cost</th><th className="align-right">Price</th><th className="align-right">Value</th><th className="align-right">Profit / loss</th></tr></thead>
          <tbody>
            {holdings && holdings.length === 0 && <tr><td colSpan="6" className="empty-message">You don't own any stocks yet. Go to the Market page and press Buy.</td></tr>}
            {(holdings || []).map(h => {
              const s = stocks.find(x => x.symbol === h.symbol);
              const price = s ? s.price : h.avgPrice;
              const value = price * h.quantity;
              const pl = value - h.avgPrice * h.quantity;
              const pct = (pl / (h.avgPrice * h.quantity)) * 100;
              return (
                <tr key={h._id}>
                  <td><strong>{s ? s.name : h.symbol}</strong><small>{h.symbol}</small></td>
                  <td className="align-right">{h.quantity}</td>
                  <td className="align-right">{money(h.avgPrice)}</td>
                  <td className="align-right">{money(price)}</td>
                  <td className="align-right">{money(value)}</td>
                  <td className={"align-right " + profitClass(pl)}>{sign(pl)}{money(pl)}<small>{sign(pct)}{pct.toFixed(2)}%</small></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
