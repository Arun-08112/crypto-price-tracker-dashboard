"use client";
import { useEffect, useRef, useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  TimeScale
);

export default function PriceChart({ labels = [], prices = [], autoRefreshKey = 0 }) {
  const chartRef = useRef(null);
  const [data, setData] = useState({ labels, datasets: [] });

  useEffect(() => {
    const chart = chartRef.current;
    let gradient = null;
    if (chart) {
      const ctx = chart.ctx || chart.canvas.getContext("2d");
      gradient = ctx.createLinearGradient(0, 0, 0, 200);
      gradient.addColorStop(0, "rgba(16,185,129,0.35)");
      gradient.addColorStop(0.6, "rgba(16,185,129,0.12)");
      gradient.addColorStop(1, "rgba(16,185,129,0.03)");
    } else {
      gradient = "rgba(16,185,129,0.12)";
    }

    setData({
      labels,
      datasets: [
        {
          label: "Price (USD)",
          data: prices,
          fill: true,
          backgroundColor: gradient,
          borderColor: "rgba(16,185,129,1)",
          pointRadius: 0,
          tension: 0.25,
        },
      ],
    });
  }, [labels, prices, autoRefreshKey]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const val = ctx.parsed.y;
            if (val || val === 0) return `$${Number(val).toLocaleString()}`;
            return "";
          },
        },
      },
    },
    scales: {
      x: {
        ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8 },
      },
      y: {
        ticks: {
          callback: function (value) {
            return `$${value >= 1 ? value.toLocaleString() : value.toFixed(6)}`;
          },
        },
      },
    },
  };

  return (
    <div className="w-full h-64 md:h-96 bg-gray-800 rounded p-3">
      <Line ref={chartRef} data={data} options={options} />
    </div>
  );
}
