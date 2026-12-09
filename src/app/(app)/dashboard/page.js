"use client";
import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import SummaryCards from "@/components/SummaryCards";
import { useAuth } from "@/context/AuthContext";
import { useMarket } from "@/context/MarketContext";
import { useToast } from "@/components/Toast";
import { postJson, useApi } from "@/lib/api";

export default function DashboardPage() {
  const { user, refreshUser } = useAuth();
  const stocks = useMarket();
  const { showToast } = useToast();
  const { data: holdings, reload } = useApi("/api/holdings");

  async function resetAccount() {
    if (!confirm("Reset your account to ₹1,00,000 and clear all holdings and history?")) return;
    await postJson("/api/account/reset");
    await refreshUser();
    reload();
    showToast("Account reset.");
  }

  return (
    <>
      <PageHeading title="Dashboard" sub="Your virtual account at a glance.">
        <button className="button button-outline" onClick={resetAccount}>Reset account</button>
      </PageHeading>

      <SummaryCards user={user} holdings={holdings} stocks={stocks} />

      <section className="dashboard-section">
        <div className="section-heading"><h2>Where to next?</h2></div>
        <div className="heading-buttons">
          <Link href="/market" className="button button-blue page-link">Buy or sell stocks</Link>
          <Link href="/chart" className="button button-outline page-link">View price chart</Link>
          <Link href="/holdings" className="button button-outline page-link">My holdings</Link>
          <Link href="/history" className="button button-outline page-link">Transaction history</Link>
        </div>
      </section>
    </>
  );
}
