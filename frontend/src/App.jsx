import React, { useState, useEffect, useMemo } from 'react'
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import AddTransactionForm from './components/AddTransactionForm'
import AnalyticsPage from './components/AnalyticsPage'
import AIBudgetAdvicePage from './components/AIBudgetAdvicePage'
import AuthPanel from './components/AuthPanel'
import Home from './components/Home'
import TopNav from './components/TopNav'
import PageContainer from './components/ui/PageContainer'

const tabs = [
  { key: 'home', label: 'Home' },
  { key: 'dashboard', label: 'Dashboard', protected: true },
  { key: 'add', label: 'Add Transaction', protected: true },
  { key: 'analytics', label: 'Analytics', protected: true },
  { key: 'ai', label: 'AI Budget Advice', protected: true },
]

const routeByTab = {
  home: '/',
  dashboard: '/dashboard',
  add: '/add',
  analytics: '/analytics',
  ai: '/ai',
}

const tabByPath = {
  '/': 'home',
  '/dashboard': 'dashboard',
  '/add': 'add',
  '/analytics': 'analytics',
  '/ai': 'ai',
}

function AppShell() {
  const isTokenValid = useMemo(
    () =>
      (token) => {
        if (!token) return false
        try {
          const payload = JSON.parse(atob(token.split('.')[1]))
          return payload?.exp && payload.exp * 1000 > Date.now()
        } catch (err) {
          return false
        }
      },
    []
  )

  const location = useLocation()
  const navigate = useNavigate()

  const [refreshKey, setRefreshKey] = useState(0)
  const [loggedIn, setLoggedIn] = useState(() => {
    const token = localStorage.getItem('access_token')
    if (isTokenValid(token)) return true
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('ft_username')
    return false
  })
  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem('access_token')
      if (!isTokenValid(token)) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        setLoggedIn(false)
      }
    }

    checkToken()
    const interval = setInterval(checkToken, 60 * 1000)
    return () => clearInterval(interval)
  }, [isTokenValid, navigate])

  const activeTab = tabByPath[location.pathname] || 'home'

  const handleNavigate = (tabKey) => {
    const target = routeByTab[tabKey] || '/'
    navigate(target)
  }

  const handleLoginSuccess = () => {
    setLoggedIn(true)
    navigate('/dashboard')
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('ft_username')
    setLoggedIn(false)
    navigate('/')
  }

  const renderProtected = (component) => {
    if (loggedIn) return component
    return (
      <div className="card glass-card" style={{ padding: 20 }}>
        <h2 className="section-title" style={{ margin: '0 0 6px' }}>Sign in to continue</h2>
        <p className="section-subtitle" style={{ marginTop: 0 }}>Access your dashboard, analytics, and AI insights.</p>
        <AuthPanel
          loggedIn={loggedIn}
          onLogin={() => {
            handleLoginSuccess()
          }}
          onLogout={handleLogout}
        />
      </div>
    )
  }

  return (
    <div className="page-shell">
      <TopNav
        tabs={tabs}
        activeTab={activeTab}
        onNavigate={handleNavigate}
        loggedIn={loggedIn}
        onLogin={() => handleNavigate('dashboard')}
        onRegister={() => handleNavigate('dashboard')}
        onLogout={handleLogout}
      />
      <main className="main-content">
        <PageContainer>
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />
            <Route
              path="/dashboard"
              element={renderProtected(<Dashboard refreshTrigger={refreshKey} loggedIn={loggedIn} />)}
            />
            <Route
              path="/add"
              element={renderProtected(
                <AddTransactionForm
                  onCreated={() => {
                    setRefreshKey((k) => k + 1)
                    navigate('/dashboard')
                  }}
                />
              )}
            />
            <Route
              path="/analytics"
              element={renderProtected(<AnalyticsPage refreshTrigger={refreshKey} loggedIn={loggedIn} />)}
            />
            <Route path="/ai" element={renderProtected(<AIBudgetAdvicePage />)} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageContainer>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
