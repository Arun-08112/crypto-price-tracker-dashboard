"use client";
import { useState, useMemo } from "react";
import useSWR from "swr";
import { BACKEND_URL } from "@/app/lib/config";

const API_URL = "http://127.0.0.1:5000/api/price/bitcoin";

const fetcher = async (url) => {
  const token = localStorage.getItem("token");

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch price");

  return res.json();
};

export default function CoinTable() {
  const {
    data: coin,
    error,
    isLoading,
  } = useSWR(API_URL, fetcher, {
    refreshInterval: 60000,
  });

  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  const coins = useMemo(() => {
    if (!coin) return [];

    return [
      {
        id: coin.symbol.toLowerCase(),
        name: coin.symbol.toUpperCase(),
        image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png", 
        current_price: coin.price_usd,
        price_change_percentage_24h: 0, 
        market_cap: 0,
        total_volume: 0,
      },
    ];
  }, [coin]);

  const filteredData = useMemo(() => {
    return coins.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [coins, search]);

  const sortedData = useMemo(() => {
    const arr = [...filteredData];
    if (sortType === "price") {
      arr.sort((a, b) => b.current_price - a.current_price);
    }
    return arr;
  }, [filteredData, sortType]);

  if (isLoading)
    return <div className="text-center p-6 text-gray-400">Loading...</div>;

  if (error)
    return (
      <div className="text-center p-6 text-red-500">
        Failed to load coin data
      </div>
    );

  return (
    <div className="bg-gray-900 p-4 rounded-xl w-full">
      <div className="flex items-center justify-between mb-4">
        <input
          type="text"
          placeholder="Search coins..."
          className="p-2 rounded bg-gray-700 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-2 bg-gray-700 rounded"
          onChange={(e) => setSortType(e.target.value)}
          value={sortType}
        >
          <option value="">Sort</option>
          <option value="price">Price</option>
        </select>
      </div>

      <table className="w-full bg-gray-800 rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-700 text-left">
            <th className="p-3">Coin</th>
            <th className="p-3 text-center">Price</th>
            <th className="p-3 text-center">24h</th>
          </tr>
        </thead>

        <tbody>
          {sortedData.map((coin) => (
            <tr
              key={coin.id}
              className="border-b border-gray-700 hover:bg-gray-700/40 cursor-pointer"
            >
              <td className="flex items-center gap-2 p-3">
                <img src={coin.image} width={24} height={24} alt="" />
                {coin.name}
              </td>

              <td className="p-3 text-center">
                ${coin.current_price.toLocaleString()}
              </td>

              <td className="p-3 text-center text-gray-400">
                {coin.price_change_percentage_24h.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
