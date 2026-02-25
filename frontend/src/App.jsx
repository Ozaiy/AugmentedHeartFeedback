import { useState, useEffect, useCallback } from 'react'
import { getFeedback, getFeedbackSummary } from './api'
import FeedbackSummaryCards from './components/FeedbackSummaryCards'
import FeedbackCategoryChart from './components/FeedbackCategoryChart'
import FeedbackOverTimeChart from './components/FeedbackOverTimeChart'
import FeedbackForm from './components/FeedbackForm'
import FeedbackList from './components/FeedbackList'

export default function App() {
  const [summary, setSummary] = useState(null)
  const [feedback, setFeedback] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = useCallback(() => {
    return Promise.all([getFeedbackSummary(), getFeedback()])
      .then(([s, f]) => {
        setSummary(s)
        setFeedback(f)
      })
      .catch((err) => setError(err.message))
  }, [])

  useEffect(() => {
    refresh().finally(() => setLoading(false))
  }, [refresh])

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1a1a2e' }}>
          User Feedback
        </h1>
        <p style={{ color: '#888', marginTop: 4, fontSize: 14 }}>
          Submit, track, and review feedback submissions
        </p>
      </header>

      {loading && (
        <div style={{ textAlign: 'center', padding: 60, color: '#888' }}>
          Loading…
        </div>
      )}

      {error && (
        <div style={{
          background: '#fff0f0', border: '1px solid #fca5a5', borderRadius: 8,
          padding: '16px 20px', color: '#dc2626', marginBottom: 24,
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <FeedbackSummaryCards data={summary} />

          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 32 }}>
            <FeedbackCategoryChart data={summary?.by_category} />
            <FeedbackOverTimeChart data={summary?.over_time} />
          </div>

          <FeedbackForm onSubmitted={refresh} />
          <FeedbackList items={feedback} onDeleted={refresh} />
        </>
      )}
    </div>
  )
}
