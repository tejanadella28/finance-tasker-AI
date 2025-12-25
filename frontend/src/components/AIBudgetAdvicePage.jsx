import React, { useState } from 'react'
import client from '../api/client'
import PrimaryButton from './ui/PrimaryButton'

export default function AIBudgetAdvicePage() {
  const [advice, setAdvice] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [warnKey, setWarnKey] = useState('')

  const handleRequest = async () => {
    setLoading(true)
    setAdvice('')
    setError('')
    setWarnKey('')
    try {
      const res = await client.post('/ai-budget-advice/')
      setAdvice(res.data.advice)
    } catch (err) {
      const detail = err.response?.data?.detail || 'Failed to fetch advice'
      setError(detail)
      if (String(detail).toLowerCase().includes('api key')) {
        setWarnKey('Please set GROQ_API_KEY on the backend and restart the server.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card ai-card glass-card" style={{ textAlign: 'center', padding: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ textAlign: 'left' }}>
          <h2 className="section-title" style={{ margin: 0 }}>AI Budget Assistant</h2>
          <p className="section-subtitle" style={{ marginTop: 6 }}>Premium, actionable tips in seconds</p>
        </div>
        <span className="badge" style={{ background: 'rgba(31, 58, 138, 0.12)', color: '#1f3a8a' }}>AI powered</span>
      </div>
      <p className="muted" style={{ marginTop: 8, textAlign: 'left' }}>
        Get three quick savings suggestions tailored to your recent spend. Your data stays in your account — we only send anonymized signals.
      </p>
      <PrimaryButton onClick={handleRequest} disabled={loading} style={{ width: '100%', marginTop: 12 }}>
        {loading ? 'AI analyzing your spend…' : 'Get personalized advice'}
      </PrimaryButton>
      {loading && <p className="muted" style={{ marginTop: 10 }}>Analyzing your spending pattern…</p>}
      {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}
      {warnKey && <p style={{ color: '#b45309', marginTop: 10 }}>{warnKey}</p>}
      {advice && (
        <div className="ai-response">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <strong>Suggestions</strong>
            <span className="badge">Actionable</span>
          </div>
          <ul style={{ margin: '8px 0 0 16px', padding: 0 }}>
            {advice
              .split(/\n|\r/)
              .filter(Boolean)
              .map((line, idx) => (
                <li key={idx} style={{ marginBottom: 6 }}>{line}</li>
              ))}
          </ul>
        </div>
      )}
    </div>
  )
}
