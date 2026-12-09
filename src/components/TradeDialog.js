"use client";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/Toast";
import { postJson } from "@/lib/api";
import { money } from "@/lib/format";

export default function TradeDialog({ trade, holdings, onClose, onDone }) {
  const ref = useRef(null);
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();
  const [qty, setQty] = useState("1");
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  // Open or close the <dialog> when "trade" changes.
  useEffect(() => {
    const dialog = ref.current;
    if (trade && !dialog.open) { setQty("1"); setServerError(""); dialog.showModal(); }
    if (!trade && dialog.open) dialog.close();
  }, [trade]);

  const stock = trade?.stock;
  const type = trade?.type;
  const owned = holdings?.find(h => h.symbol === stock?.symbol)?.quantity || 0;
  const max = !trade ? 0 : type === "BUY" ? Math.floor(user.cashBalance / stock.price) : owned;
  const n = Number(qty);

  let checkError = "";
  if (trade) {
    if (!Number.isInteger(n) || n < 1) checkError = "Enter a whole number of 1 or more.";
    else if (n > max) checkError = type === "BUY" ? "Not enough virtual cash for that quantity." : "You don't own that many shares.";
  }

  async function submit(e) {
    e.preventDefault();
    if (checkError) return;
    setBusy(true);
    const { ok, data } = await postJson("/api/trade", { symbol: stock.symbol, type, quantity: n });
    setBusy(false);
    if (!ok) { setServerError(data.error || "Trade failed."); return; }
    showToast(data.message);
    await refreshUser();
    onDone();
    onClose();
  }

  return (
    <dialog ref={ref} onClose={onClose}>
      <form onSubmit={submit}>
        <h3>{trade ? (type === "BUY" ? "Buy " : "Sell ") + stock.symbol : ""}</h3>
        <p>{trade ? `${stock.name} at about ${money(stock.price)} · You can ${type === "BUY" ? "afford" : "sell"} up to ${max}` : ""}</p>
        <label htmlFor="quantityInput">Quantity</label>
        <input type="number" id="quantityInput" min="1" step="1" value={qty} onChange={e => { setQty(e.target.value); setServerError(""); }} required />
        <p className="dialog-total">Total: <strong>{money(trade && n > 0 ? n * stock.price : 0)}</strong></p>
        <p className="error-message" role="alert">{checkError || serverError}</p>
        <div className="dialog-buttons">
          <button type="button" className="button button-outline" onClick={onClose}>Cancel</button>
          <button type="submit" className="button button-blue" disabled={Boolean(checkError) || busy}>{type === "BUY" ? "Buy shares" : "Sell shares"}</button>
        </div>
      </form>
    </dialog>
  );
}
