import { deleteFeedback } from '../api'

const CATEGORY_COLORS = {
  'Bug Report': { bg: '#fef2f2', color: '#dc2626' },
  'Feature Request': { bg: '#eff6ff', color: '#2563eb' },
  'General': { bg: '#f0fdf4', color: '#16a34a' },
  'Support': { bg: '#fefce8', color: '#ca8a04' },
}

function CategoryBadge({ category }) {
  const style = CATEGORY_COLORS[category] ?? { bg: '#f3f4f6', color: '#374151' }
  return (
    <span style={{
      background: style.bg,
      color: style.color,
      borderRadius: 6,
      padding: '2px 10px',
      fontSize: 12,
      fontWeight: 600,
    }}>
      {category}
    </span>
  )
}

export default function FeedbackList({ items, onDeleted }) {
  if (!items || items.length === 0) {
    return (
      <div style={{
        background: '#fff',
        borderRadius: 12,
        padding: '28px 32px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
        color: '#888',
        textAlign: 'center',
      }}>
        No feedback entries yet.
      </div>
    )
  }

  async function handleDelete(id) {
    try {
      await deleteFeedback(id)
      onDeleted()
    } catch (err) {
      alert(`Failed to delete: ${err.message}`)
    }
  }

  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: '28px 32px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#1a1a2e' }}>
        All Feedback ({items.length})
      </h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f3f4f6' }}>
              {['Name', 'Email', 'Category', 'Comment', 'Date', ''].map((h) => (
                <th key={h} style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  fontSize: 12,
                  color: '#888',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                  fontWeight: 600,
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f9fafb' }}>
                <td style={{ padding: '12px', fontWeight: 500, color: '#1a1a2e', whiteSpace: 'nowrap' }}>
                  {item.name}
                </td>
                <td style={{ padding: '12px', color: '#6b7280', whiteSpace: 'nowrap' }}>
                  {item.email}
                </td>
                <td style={{ padding: '12px', whiteSpace: 'nowrap' }}>
                  <CategoryBadge category={item.category} />
                </td>
                <td style={{ padding: '12px', color: '#374151', maxWidth: 300 }}>
                  <span title={item.comment}>
                    {item.comment.length > 80 ? item.comment.slice(0, 80) + '…' : item.comment}
                  </span>
                </td>
                <td style={{ padding: '12px', color: '#9ca3af', whiteSpace: 'nowrap', fontSize: 13 }}>
                  {new Date(item.created_at).toLocaleDateString()}
                </td>
                <td style={{ padding: '12px' }}>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{
                      background: 'none',
                      border: '1px solid #fca5a5',
                      borderRadius: 6,
                      color: '#dc2626',
                      padding: '4px 10px',
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
