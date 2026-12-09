import { money } from "@/lib/format";

export default function TransactionTable({ transactions }) {
  return (
    <section className="dashboard-section" id="history">
      <div className="section-heading"><h2>Transaction history</h2></div>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Date</th><th>Type</th><th>Stock</th><th className="align-right">Qty</th><th className="align-right">Price</th><th className="align-right">Total</th></tr></thead>
          <tbody>
            {transactions && transactions.length === 0 && <tr><td colSpan="6" className="empty-message">No transactions yet.</td></tr>}
            {(transactions || []).map(t => (
              <tr key={t._id}>
                <td>{new Date(t.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</td>
                <td><span className={"trade-type " + (t.type === "BUY" ? "type-buy" : "type-sell")}>{t.type}</span></td>
                <td>{t.symbol}</td>
                <td className="align-right">{t.quantity}</td>
                <td className="align-right">{money(t.price)}</td>
                <td className="align-right">{money(t.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
