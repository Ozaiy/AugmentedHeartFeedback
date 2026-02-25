import { useState } from 'react'
import { submitFeedback } from '../api'

const CATEGORIES = ['Bug Report', 'Feature Request', 'General', 'Support']

const empty = { name: '', email: '', category: '', comment: '' }

export default function FeedbackForm({ onSubmitted }) {
  const [form, setForm] = useState(empty)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await submitFeedback(form)
      setForm(empty)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
      onSubmitted()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
  }

  const labelStyle = {
    display: 'block',
    fontSize: 13,
    fontWeight: 600,
    color: '#374151',
    marginBottom: 6,
  }

  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: '28px 32px',
      marginBottom: 32,
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 24, color: '#1a1a2e' }}>
        Submit Feedback
      </h2>

      {success && (
        <div style={{
          background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 8,
          padding: '12px 16px', color: '#16a34a', marginBottom: 20, fontSize: 14,
        }}>
          Feedback submitted successfully!
        </div>
      )}

      {error && (
        <div style={{
          background: '#fff0f0', border: '1px solid #fca5a5', borderRadius: 8,
          padding: '12px 16px', color: '#dc2626', marginBottom: 20, fontSize: 14,
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 16 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <label style={labelStyle}>Name</label>
            <input
              style={inputStyle}
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <label style={labelStyle}>Email</label>
            <input
              style={inputStyle}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>
          <div style={{ flex: 1, minWidth: 180 }}>
            <label style={labelStyle}>Category</label>
            <select
              style={inputStyle}
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category…</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Comment</label>
          <textarea
            style={{ ...inputStyle, minHeight: 90, resize: 'vertical' }}
            name="comment"
            value={form.comment}
            onChange={handleChange}
            placeholder="Describe your feedback…"
            required
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{
            background: '#6366f1',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '10px 24px',
            fontSize: 14,
            fontWeight: 600,
            cursor: submitting ? 'not-allowed' : 'pointer',
            opacity: submitting ? 0.7 : 1,
          }}
        >
          {submitting ? 'Submitting…' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  )
}
