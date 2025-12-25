import React, { useEffect, useState } from 'react'
import client from '../api/client'
import StatCard from './ui/StatCard'
import MonthlyExpensesChart from './MonthlyExpensesChart'
import PageSection from './ui/PageSection'
import ChartCard from './ui/ChartCard'

const formatCurrency = (value) => `$${Number(value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export default function Dashboard({ refreshTrigger, loggedIn }) {
  const [transactions, setTransactions] = useState([])
  const [monthly, setMonthly] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      if (!loggedIn) {
        setTransactions([])
        setMonthly([])
        setLoading(false)
        return
      }
      setLoading(true)
      setError('')
      try {
        const [txRes, monthRes] = await Promise.all([
          client.get('/transactions/'),
          client.get('/analytics/monthly-expenses/'),
        ])
        setTransactions(txRes.data.slice(0, 10))
        setMonthly(monthRes.data)
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [refreshTrigger, loggedIn])

  const income = transactions
    .filter((t) => t.transaction_type === 'INCOME')
    .reduce((sum, t) => sum + Number(t.amount), 0)
  const expense = transactions
    .filter((t) => t.transaction_type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0)
  const net = income - expense

  if (!loggedIn) {
    return <div className="card">Please log in to view your dashboard.</div>
  }

  return (
    <div className="stack">
      <PageSection title="Overview" subtitle="Above-the-fold clarity on cashflow">
        <div className="kpi-grid">
          <StatCard label="Total Income" value={formatCurrency(income)} tone="income" hint="Current period" icon="⬆" />
          <StatCard label="Total Expense" value={formatCurrency(expense)} tone="expense" hint="Current period" icon="⬇" />
          <StatCard label="Net Savings" value={formatCurrency(net)} tone="net" hint="Income - Expense" icon="≡" />
        </div>
      </PageSection>

      <PageSection title="Activity & Trends" subtitle="Stay ahead with recent moves and monthly spend">
        <div className="two-col">
          <ChartCard
            title="Recent Transactions"
            subtitle="Last 10 entries"
            action={<span className="pill">Live</span>}
          >
            {loading ? (
              <p className="muted">Loading...</p>
            ) : error ? (
              <p style={{ color: 'red' }}>{error}</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th align="left">Date</th>
                      <th align="left">Type</th>
                      <th align="left">Category</th>
                      <th align="right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((t) => (
                      <tr key={t.id}>
                        <td>{t.date}</td>
                        <td>
                          <span className={`table-status ${t.transaction_type === 'INCOME' ? 'income' : 'expense'}`}>
                            {t.transaction_type}
                          </span>
                        </td>
                        <td>{t.category_detail?.name}</td>
                        <td align="right" style={{ fontWeight: 700 }}>{formatCurrency(t.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </ChartCard>

          <MonthlyExpensesChart data={monthly} />
        </div>
      </PageSection>
    </div>
  )
}
