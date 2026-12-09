"use client";
import PageHeading from "@/components/PageHeading";
import TransactionTable from "@/components/TransactionTable";
import { useApi } from "@/lib/api";

export default function HistoryPage() {
  const { data: transactions } = useApi("/api/transactions");
  return (
    <>
      <PageHeading title="Transaction history" sub="Every buy and sell you have made." />
      <TransactionTable transactions={transactions} />
    </>
  );
}
