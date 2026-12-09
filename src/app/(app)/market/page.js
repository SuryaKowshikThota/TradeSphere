"use client";
import { useState } from "react";
import PageHeading from "@/components/PageHeading";
import StockTable from "@/components/StockTable";
import TradeDialog from "@/components/TradeDialog";
import { useMarket } from "@/context/MarketContext";
import { useToast } from "@/components/Toast";
import { useApi } from "@/lib/api";

export default function MarketPage() {
  const stocks = useMarket();
  const { showToast } = useToast();
  const { data: holdings, reload } = useApi("/api/holdings");
  const [trade, setTrade] = useState(null);   // { type, stock } while the dialog is open

  function openTrade(type, stock) {
    if (type === "SELL" && !(holdings || []).some(h => h.symbol === stock.symbol)) {
      showToast(`You don't own any ${stock.symbol} shares.`, true);
      return;
    }
    setTrade({ type, stock });
  }

  return (
    <>
      <PageHeading title="Market" sub="Search stocks and buy or sell with virtual cash." />
      <StockTable stocks={stocks} onTrade={openTrade} />
      <TradeDialog trade={trade} holdings={holdings} onClose={() => setTrade(null)} onDone={reload} />
    </>
  );
}
