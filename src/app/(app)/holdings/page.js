"use client";
import PageHeading from "@/components/PageHeading";
import HoldingsTable from "@/components/HoldingsTable";
import { useMarket } from "@/context/MarketContext";
import { useApi } from "@/lib/api";

export default function HoldingsPage() {
  const stocks = useMarket();
  const { data: holdings } = useApi("/api/holdings");
  return (
    <>
      <PageHeading title="My holdings" sub="The stocks you own right now." />
      <HoldingsTable holdings={holdings} stocks={stocks} />
    </>
  );
}
