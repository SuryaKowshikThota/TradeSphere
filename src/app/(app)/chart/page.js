import PageHeading from "@/components/PageHeading";
import PriceChart from "@/components/PriceChart";

// "/chart?stock=TSLA" opens the chart with that stock selected.
export default async function ChartPage({ searchParams }) {
  const { stock } = await searchParams;
  return (
    <>
      <PageHeading title="Price chart" sub="Watch how a stock's price moves." />
      <PriceChart initialSymbol={stock} />
    </>
  );
}
