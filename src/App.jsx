import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function App() {
  const [history, setHistory] = useState([]);
  const [priceTrends, setPriceTrends] = useState({});
  const [delayTrends, setDelayTrends] = useState({});

  const fetchData = async () => {
    const res = await axios.get("https://airline-backend-gfwp.onrender.com");
    setHistory(res.data.history);
    setPriceTrends(res.data.price_trends);
    setDelayTrends(res.data.delay_trends);
  };

  // Auto-refresh every 5 seconds
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 25, fontFamily: "Arial" }}>
      <h1>✈️ Airline Price & Delay Analytics</h1>
      <p>📊 Real-time Trend Analysis for Travel Decision Support</p>

      {/* PRICE CHART */}
      <h3>💰 Ticket Price Trends (₹)</h3>
      <LineChart width={900} height={300} data={history}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line dataKey="IndiGo_price" stroke="#1f77b4" />
        <Line dataKey="Air India_price" stroke="#d62728" />
        <Line dataKey="SpiceJet_price" stroke="#2ca02c" />
      </LineChart>

      {/* DELAY CHART */}
      <h3 style={{ marginTop: 40 }}>⏰ Flight Delay Trends (Minutes)</h3>
      <LineChart width={900} height={300} data={history}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          dataKey="IndiGo_delay"
          stroke="#1f77b4"
          strokeDasharray="5 5"
        />
        <Line
          dataKey="Air India_delay"
          stroke="#d62728"
          strokeDasharray="5 5"
        />
        <Line
          dataKey="SpiceJet_delay"
          stroke="#2ca02c"
          strokeDasharray="5 5"
        />
      </LineChart>

      {/* TREND SUMMARY */}
      <h3 style={{ marginTop: 40 }}>📈 Trend Analysis Summary</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Airline</th>
            <th>Avg Price (₹)</th>
            <th>Avg Delay (mins)</th>
            <th>Recommendation</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(priceTrends).map((airline) => (
            <tr key={airline}>
              <td>{airline}</td>
              <td>{priceTrends[airline]}</td>
              <td>{delayTrends[airline]}</td>
              <td>
                {delayTrends[airline] > 30
                  ? "❌ Avoid (High Delay)"
                  : "✅ Good Choice"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
