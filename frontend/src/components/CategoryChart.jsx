import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd']
const fmtY = (v) => `$${(v / 1000).toFixed(0)}k`
const fmtTip = (v) => [`$${v.toLocaleString()}`, 'Revenue']

export default function CategoryChart({ data }) {
  if (!data || data.length === 0) return null
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: '24px 28px',
      flex: 1,
      minWidth: 280,
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#1a1a2e' }}>
        Revenue by Category
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="category" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={fmtY} tick={{ fontSize: 12 }} width={55} />
          <Tooltip formatter={fmtTip} />
          <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
