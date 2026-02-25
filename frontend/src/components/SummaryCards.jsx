const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const fmtNum = new Intl.NumberFormat('en-US')

function Card({ title, value, sub }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: '24px 28px',
      flex: 1,
      minWidth: 180,
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    }}>
      <p style={{ fontSize: 13, color: '#888', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>{title}</p>
      <p style={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e' }}>{value}</p>
      {sub && <p style={{ fontSize: 12, color: '#aaa', marginTop: 4 }}>{sub}</p>}
    </div>
  )
}

export default function SummaryCards({ data }) {
  if (!data) return null
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 32 }}>
      <Card title="Total Revenue" value={fmt.format(data.total_revenue)} />
      <Card title="Total Orders" value={fmtNum.format(data.total_orders)} />
      <Card title="Avg Order Value" value={fmt.format(data.avg_order_value)} />
      <Card title="Top Category" value={data.top_category} sub="by revenue" />
    </div>
  )
}
