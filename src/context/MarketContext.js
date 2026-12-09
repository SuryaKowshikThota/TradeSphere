"use client";
import { createContext, useContext, useEffect, useState } from "react";

const MarketContext = createContext([]);

// Loads the stock prices and asks for new ones every 4 seconds.
export function MarketProvider({ children }) {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    let stopped = false;
    async function load() {
      try {
        const res = await fetch("/api/stocks", { cache: "no-store" });
        if (!stopped && res.ok) setStocks(await res.json());
      } catch {}
    }
    load();
    const timer = setInterval(load, 4000);
    return () => { stopped = true; clearInterval(timer); };
  }, []);

  return <MarketContext.Provider value={stocks}>{children}</MarketContext.Provider>;
}

export const useMarket = () => useContext(MarketContext);
