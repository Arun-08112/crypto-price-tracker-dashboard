"use client";
import useSWR from "swr";
import { fetcher } from "@/app/lib/api";
import PriceChart from "@/components/PriceChart";
import { useMemo } from "react";
import Link from "next/link";
import { BACKEND_URL } from "@/app/lib/config";

export default function CoinDetails({ params }) {
  const { id } = params;

  const { data: coin, error: coinErr } = useSWR(
    `https://api.coingecko.com/api/v3/coins/${id}`,
    fetcher
  );

  const { data: backendPrice, error: backendErr } = useSWR(
    `${BACKEND_URL}/price/${id}`,
    fetcher,
    { refreshInterval: 30000 } 
  );


  const { data: chartData } = useSWR(
    `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7&interval=hourly`,
    fetcher,
    { refreshInterval: 60000 }
  );

  if (!coin) return <p className="p-6 text-gray-400">Loading coin...</p>;
  if (coinErr) return <p className="p-6 text-red-500">Error loading coin.</p>;

  const { labels, prices } = useMemo(() => {
    if (!chartData?.prices) return { labels: [], prices: [] };
    const labs = chartData.prices.map((p) => {
      const d = new Date(p[0]);
      return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    });
    const vals = chartData.prices.map((p) => p[1]);
    return { labels: labs, prices: vals };
  }, [chartData]);

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-4">
        <img src={coin.image?.large} alt={coin.name} className="w-14 h-14" />
        <div>
          <h1 className="text-3xl font-bold">{coin.name} ({coin.symbol?.toUpperCase()})</h1>
          <p className="text-gray-400">Rank #{coin.market_cap_rank}</p>
        </div>
        <div className="ml-auto">
          <Link href="/dashboard">
            <button className="bg-gray-700 px-3 py-2 rounded">← Back</button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PriceChart labels={labels} prices={prices} autoRefreshKey={chartData ? chartData.updated_at : 0} />
        </div>

        <div className="bg-gray-800 p-4 rounded">
          <p className="text-lg">Current Price</p>
          <p className="text-2xl font-semibold mt-2">${coin.market_data.current_price.usd.toLocaleString()}</p>

          <div className="mt-4 space-y-2 text-sm text-gray-300">
            <div>24h High: ${coin.market_data.high_24h.usd.toLocaleString()}</div>
            <div>24h Low: ${coin.market_data.low_24h.usd.toLocaleString()}</div>
            <div>Market Cap: ${coin.market_data.market_cap.usd.toLocaleString()}</div>
            <div>Circulating Supply: {coin.market_data.circulating_supply?.toLocaleString()}</div>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold mb-2">Description</h4>
            <p className="text-sm text-gray-300 line-clamp-6" dangerouslySetInnerHTML={{ __html: coin.description.en || "No description" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
