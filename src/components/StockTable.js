"use client";
import Link from "next/link";
import { useState } from "react";
import { money, sign, profitClass } from "@/lib/format";

export default function StockTable({ stocks, onTrade }) {
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const list = stocks.filter(s => s.name.toLowerCase().includes(q) || s.symbol.toLowerCase().includes(q));

  return (
    <section className="dashboard-section" id="market">
      <div className="section-heading">
        <h2>Market</h2>
        <input type="search" placeholder="Search by name or symbol" aria-label="Search stocks" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>Stock</th><th className="align-right">Price</th><th className="align-right">Today</th><th className="align-right">Trade</th></tr></thead>
          <tbody>
            {list.length === 0 && <tr><td colSpan="4" className="empty-message">{stocks.length ? "No stocks match your search." : "Loading prices..."}</td></tr>}
            {list.map(s => {
              const change = ((s.price - s.history[0]) / s.history[0]) * 100;
              return (
                <tr key={s.symbol}>
                  <td><strong>{s.name}</strong><small>{s.symbol}</small></td>
                  <td className="align-right">{money(s.price)}</td>
                  <td className={"align-right " + profitClass(change)}>{sign(change)}{change.toFixed(2)}%</td>
                  <td className="align-right">
                    <Link href={"/chart?stock=" + s.symbol} className="button button-outline page-link">Chart</Link>{" "}
                    <button className="button button-buy" onClick={() => onTrade("BUY", s)}>Buy</button>{" "}
                    <button className="button button-sell" onClick={() => onTrade("SELL", s)}>Sell</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
