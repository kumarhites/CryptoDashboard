import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  TimeScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "chartjs-adapter-date-fns";
import { useEffect, useState } from "react";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  TimeScale,
  Title,
  Tooltip,
  Legend
);

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinChart = ({ coinId }) => {
  // initialize to a safe empty data object to avoid null
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `${API_URL}/${coinId}/market_chart?vs_currency=inr&days=7`
        );
        if (!res.ok) throw new Error("Failed to fetch chart data");
        const data = await res.json();
        const prices = (data.prices || []).map((price) => ({
          x: price[0],
          y: price[1],
        }));

        setChartData({
          datasets: [
            {
              label: "Price(INR)",
              data: prices,
              fill: true,
              borderColor: "#007bff",
              backgroundColor: "rgba(0, 123, 255, 0.1)",
              pointRadius: 0,
              tension: 0.3,
            },
          ],
        });
      } catch (err) {
        setError(err.message || "Error loading chart");
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
  }, [coinId]);

  if (loading) return <p>Loading Chart...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ marginTop: "30px" }}>
      {/* key forces remount when coinId changes; redraw ensures chart is recreated */}
      {chartData && chartData.datasets && chartData.datasets.length > 0 && (
        <Line
          key={coinId}
          redraw
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: { mode: "index", intersect: false },
            },
            scales: {
              x: {
                type: "time",
                time: {
                  unit: "day",
                },
                ticks: {
                  autoSkip: true,
                  maxTicksLimit: 7,
                },
              },
              y: {
                ticks: {
                  callback: (value) => `₹${value.toLocaleString()}`,
                },
              },
            },
          }}
        />
      )}
    </div>
  );
};

export default CoinChart;
