import React, { useState } from 'react'
import client from '../api/client'
import PrimaryButton from './ui/PrimaryButton'

export default function AuthPanel({ loggedIn, onLogin, onLogout }) {
  const [username, setUsername] = useState(localStorage.getItem('ft_username') || '')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const login = async (e) => {
    e.preventDefault()
    if (!username || !password || loading) return
    setStatus('')
    setLoading(true)
    try {
      const res = await client.post('/auth/token/', { username: username.trim(), password })
      localStorage.setItem('access_token', res.data.access)
      localStorage.setItem('refresh_token', res.data.refresh)
      localStorage.setItem('ft_username', username.trim())
      onLogin?.()
      setStatus('Logged in')
    } catch (err) {
      setStatus(err.response?.data?.detail || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const register = async (e) => {
    e.preventDefault()
    if (!username || !password || loading) return
    setStatus('')
    setLoading(true)
    try {
      await client.post('/auth/register/', { username: username.trim(), password })
      setStatus('Registered. Now log in.')
      setMode('login')
    } catch (err) {
      setStatus(err.response?.data?.detail || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('ft_username')
    onLogout?.()
    setStatus('Logged out')
  }

  return (
    <div id="auth-panel" className="card glass-card" style={{ marginBottom: 20 }}>
      <div className="profile-card">
        <div className="profile-meta">
          <div
            className="brand-badge"
            style={{ width: 44, height: 44, fontSize: 14, borderRadius: 14, background: 'linear-gradient(135deg, #1f3a8a, #0ea5e9)' }}
          >
            {(username || 'Guest').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 800, letterSpacing: '-0.02em' }}>{loggedIn ? username || 'You' : 'Guest'}</div>
            <div className="muted" style={{ fontSize: 12 }}>{loggedIn ? 'Authenticated' : 'Not signed in'}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={`badge ${loggedIn ? 'success' : 'neutral'}`}>
            {loggedIn ? 'Active session' : 'Requires login'}
          </span>
          {loggedIn && (
            <PrimaryButton onClick={logout} style={{ paddingInline: 12 }}>Logout</PrimaryButton>
          )}
        </div>
      </div>

      {!loggedIn && (
        <form onSubmit={mode === 'login' ? login : register} style={{ marginTop: 14 }}>
          <div className="form-grid">
            <div className="field">
              <label>Username</label>
              <input
                placeholder="acme-user"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Password</label>
              <input
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            <button
              type={mode === 'login' ? 'submit' : 'button'}
              className={`btn ${mode === 'login' ? '' : 'btn-secondary'}`}
              onClick={mode === 'login' ? undefined : () => setMode('login')}
              disabled={loading}
              style={{ flex: 1 }}
            >
              Login
            </button>
            <button
              type={mode === 'register' ? 'submit' : 'button'}
              className={`btn ${mode === 'register' ? '' : 'btn-secondary'}`}
              onClick={mode === 'register' ? undefined : () => setMode('register')}
              disabled={loading}
              style={{ flex: 1 }}
            >
              Register
            </button>
          </div>
          <div className="muted" style={{ fontSize: 12, marginTop: 8 }}>
            {mode === 'login'
              ? 'Use your credentials to enter the workspace.'
              : 'Create an account, then switch to Login to get tokens.'}
          </div>
        </form>
      )}

      {status && <div style={{ marginTop: 10, fontSize: 12 }}>{status}</div>}
    </div>
  )
}
