const BASE = '/api'

async function fetchJSON(path, options) {
  const res = await fetch(`${BASE}${path}`, options)
  if (!res.ok) throw new Error(`API error: ${res.status} ${path}`)
  if (res.status === 204) return null
  return res.json()
}

export const getFeedback = () => fetchJSON('/feedback/')
export const submitFeedback = (data) =>
  fetchJSON('/feedback/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
export const deleteFeedback = (id) =>
  fetchJSON(`/feedback/${id}/`, { method: 'DELETE' })
export const getFeedbackSummary = () => fetchJSON('/feedback/summary/')
