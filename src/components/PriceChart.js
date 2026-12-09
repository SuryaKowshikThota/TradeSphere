"use client";
import { useEffect, useRef, useState } from "react";
import { useMarket } from "@/context/MarketContext";
import { money, sign, profitClass } from "@/lib/format";

// Draws the chart on a <canvas>. This is the same drawing code as before.
function draw(canvas, stock, hoverIndex) {
  const data = stock.history;
  const c = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  const left = 80, right = 20, top = 20, bottom = 34;

  let min = Math.min(...data), max = Math.max(...data);
  if (min === max) { min -= 1; max += 1; }
  const space = (max - min) * 0.1;
  min -= space; max += space;

  const x = i => left + (i / (data.length - 1)) * (w - left - right);
  const y = p => top + (1 - (p - min) / (max - min)) * (h - top - bottom);
  const isUp = data[data.length - 1] >= data[0];
  const color = isUp ? "#16a34a" : "#dc2626";

  c.clearRect(0, 0, w, h);
  c.font = "14px Arial";
  for (let i = 0; i <= 4; i++) {
    const price = min + ((max - min) * i) / 4;
    c.strokeStyle = "#e2e8f0"; c.lineWidth = 1;
    c.beginPath(); c.moveTo(left, y(price)); c.lineTo(w - right, y(price)); c.stroke();
    c.fillStyle = "#64748b";
    c.fillText(Math.round(price).toLocaleString("en-IN"), 6, y(price) + 5);
  }

  c.beginPath();
  c.moveTo(x(0), h - bottom);
  data.forEach((p, i) => c.lineTo(x(i), y(p)));
  c.lineTo(x(data.length - 1), h - bottom);
  c.closePath();
  c.fillStyle = isUp ? "#dcfce7" : "#fee2e2";
  c.fill();

  c.beginPath();
  data.forEach((p, i) => (i === 0 ? c.moveTo(x(i), y(p)) : c.lineTo(x(i), y(p))));
  c.strokeStyle = color; c.lineWidth = 3; c.stroke();

  c.beginPath(); c.arc(x(data.length - 1), y(stock.price), 5, 0, Math.PI * 2); c.fillStyle = color; c.fill();
  c.fillStyle = "#64748b";
  c.fillText("Earlier", left, h - 10);
  c.fillText("Now", w - right - 30, h - 10);

  if (hoverIndex !== null && data[hoverIndex] !== undefined) {
    const hx = x(hoverIndex), hy = y(data[hoverIndex]);
    c.strokeStyle = "#94a3b8"; c.lineWidth = 1;
    c.beginPath(); c.moveTo(hx, top); c.lineTo(hx, h - bottom); c.stroke();
    c.beginPath(); c.arc(hx, hy, 5, 0, Math.PI * 2); c.fillStyle = "#0b1a4a"; c.fill();
    const boxX = hx > w / 2 ? hx - 130 : hx + 10;
    c.fillStyle = "#0b1a4a"; c.fillRect(boxX, top, 120, 28);
    c.fillStyle = "#ffffff"; c.fillText(money(data[hoverIndex]), boxX + 10, top + 19);
  }
}

export default function PriceChart({ initialSymbol }) {
  const stocks = useMarket();
  const [symbol, setSymbol] = useState(initialSymbol || "AAPL");
  const [hover, setHover] = useState(null);
  const canvasRef = useRef(null);
  const stock = stocks.find(s => s.symbol === symbol) || stocks[0];

  useEffect(() => {
    if (stock && canvasRef.current) draw(canvasRef.current, stock, hover);
  }, [stock, hover]);

  if (!stock) return <section className="dashboard-section"><p className="empty-message">Loading prices...</p></section>;

  const change = ((stock.price - stock.history[0]) / stock.history[0]) * 100;

  function onMove(e) {
    const canvas = canvasRef.current;
    const box = canvas.getBoundingClientRect();
    const mouseX = (e.clientX - box.left) * (canvas.width / box.width);
    const count = stock.history.length;
    const index = Math.round(((mouseX - 80) / (canvas.width - 100)) * (count - 1));
    setHover(Math.min(count - 1, Math.max(0, index)));
  }

  return (
    <section className="dashboard-section" id="chart">
      <div className="section-heading">
        <h2>Price chart</h2>
        <select id="chartStock" aria-label="Choose a stock" value={stock.symbol} onChange={e => { setSymbol(e.target.value); setHover(null); }}>
          {stocks.map(s => <option key={s.symbol} value={s.symbol}>{s.name} ({s.symbol})</option>)}
        </select>
      </div>
      <div className="chart-info">
        <strong>{stock.name} {money(stock.price)}</strong>
        <span className={profitClass(change)}>{sign(change)}{change.toFixed(2)}%</span>
        <span>High {money(Math.max(...stock.history))} · Low {money(Math.min(...stock.history))}</span>
      </div>
      <canvas id="priceChart" ref={canvasRef} width="1000" height="340" onMouseMove={onMove} onMouseLeave={() => setHover(null)} />
      <small>Each point is one price update (every 4 seconds). Move the mouse over the chart to see a price.</small>
    </section>
  );
}
