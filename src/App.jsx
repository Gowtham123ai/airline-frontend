import { useEffect, useState } from "react"
import axios from "axios"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"

const API_URL = "https://airline-backend-gfwp.onrender.com/api/realtime" 
// ⬆️ replace with YOUR Render URL

function App() {
  const [data, setData] = useState({ history: [], airlines: [] })
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL)
      setData(res.data)
      setError(null)
    } catch (err) {
      console.error(err)
      setError("Backend not responding (Render may be waking up)")
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  if (error) {
    return <h3 style={{ padding: 20 }}>{error}</h3>
  }

  if (!data || data.history.length === 0) {
    return <h3 style={{ padding: 20 }}>Loading live airline data…</h3>
  }

  const chartData = data.history.map(item => ({
    time: item.time,
    IndiGo: item["IndiGo_price"],
    AirIndia: item["Air India_price"],
    SpiceJet: item["SpiceJet_price"]
  }))

  return (
    <div style={{ padding: 20 }}>
      <h1>✈️ Airline Price Comparison</h1>
      <p>📊 Auto-refreshing every 5 seconds</p>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="IndiGo" stroke="#1f77b4" />
          <Line type="monotone" dataKey="AirIndia" stroke="#d62728" />
          <Line type="monotone" dataKey="SpiceJet" stroke="#2ca02c" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default App
