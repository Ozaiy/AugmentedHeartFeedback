import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

const fmtY = (v) => `$${(v / 1000).toFixed(0)}k`
const fmtTip = (v) => [`$${v.toLocaleString()}`, 'Revenue']

export default function RevenueChart({ data }) {
  if (!data || data.length === 0) return null
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: '24px 28px',
      marginBottom: 24,
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#1a1a2e' }}>
        Monthly Revenue
      </h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={fmtY} tick={{ fontSize: 12 }} width={55} />
          <Tooltip formatter={fmtTip} />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
