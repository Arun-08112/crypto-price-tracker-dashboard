"use client";
import { useState, useMemo } from "react";
import useSWR from "swr";
import { BACKEND_URL } from "@/app/lib/config";
import { useRouter } from "next/navigation";

const API_URL = `${BACKEND_URL}/coins/top100`;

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

  // 🔹 MODAL STATES (moved inside component)
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [showModal, setShowModal] = useState(false);

const router = useRouter();

const handleRowClick = (coin) => {
  router.push(`/coin/${coin.id}`);
};


  const closeModal = () => {
    setShowModal(false);
    setSelectedCoin(null);
  };

  const coins = useMemo(() => {
    if (!coin || !Array.isArray(coin)) return [];

    return coin.map((c) => ({
      id: c.id,
      name: c.symbol?.toUpperCase() || "",
      image: c.image,
      current_price: c.current_price || 0,
      price_change_percentage_24h: c.price_change_percentage_24h || 0,
      market_cap: c.market_cap || 0,
      total_volume: c.total_volume || 0,
    }));
  }, [coin]);

  const filteredData = useMemo(() => {
    return coins.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [coins, search]);

  const sortedData = useMemo(() => {
    const arr = [...filteredData];
    if (sortType === "price")
      arr.sort((a, b) => b.current_price - a.current_price);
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
              onClick={() => handleRowClick(coin)}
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

      {/* 🔹 Modal */}
      {showModal && selectedCoin && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-gray-800 p-6 rounded-xl w-[350px] md:w-[500px] shadow-xl animate-fadeIn">
            <div className="flex justify-between items-center border-b border-gray-600 pb-3 mb-4">
              <h2 className="text-xl font-semibold text-white">
                {selectedCoin.name} Details
              </h2>
              <button
                onClick={closeModal}
                className="text-white text-lg font-bold"
              >
                ✖
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <img
                src={selectedCoin.image}
                alt={selectedCoin.name}
                width={40}
                height={40}
              />
              <p className="text-gray-300 text-lg">{selectedCoin.name}</p>
            </div>

            <p className="text-gray-400 mb-2">
              <strong className="text-white">Price:</strong> $
              {selectedCoin.current_price?.toLocaleString()}
            </p>

            <p className="text-gray-400 mb-2">
              <strong className="text-white">24h Change:</strong>{" "}
              {selectedCoin.price_change_percentage_24h?.toFixed(2)}%
            </p>

            <p className="text-gray-400 mb-4">
              <strong className="text-white">Market Cap:</strong> $
              {selectedCoin.market_cap?.toLocaleString()}
            </p>

            <button
              onClick={closeModal}
              className="w-full bg-[var(--heading)] text-white p-2 rounded-lg hover:opacity-80 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}




