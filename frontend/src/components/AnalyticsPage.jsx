import React, { useEffect, useMemo, useState } from 'react'
import client from '../api/client'
import MonthlyExpensesChart from './MonthlyExpensesChart'
import CategoryPieChart from './CategoryPieChart'
import IncomeExpenseLineChart from './IncomeExpenseLineChart'
import PageSection from './ui/PageSection'
import InsightCard from './ui/InsightCard'

export default function AnalyticsPage({ refreshTrigger, loggedIn }) {
  const [monthly, setMonthly] = useState([])
  const [category, setCategory] = useState([])
  const [summary, setSummary] = useState({})
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      if (!loggedIn) {
        setMonthly([])
        setCategory([])
        setSummary({})
        setError('')
        return
      }
      try {
        const [mRes, cRes, sRes] = await Promise.all([
          client.get('/analytics/monthly-expenses/'),
          client.get('/analytics/category-spending/'),
          client.get('/analytics/income-vs-expense/'),
        ])
        setMonthly(mRes.data)
        setCategory(cRes.data)
        setSummary(sRes.data)
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load analytics')
      }
    }
    load()
  }, [refreshTrigger, loggedIn])

  const insights = useMemo(() => {
    if (!monthly?.length) return []
    const latest = monthly[monthly.length - 1]
    const prev = monthly[monthly.length - 2]
    const change = prev ? Number(latest.total) - Number(prev.total) : 0
    const direction = change > 0 ? 'up' : 'down'
    return [
      `This month: $${Number(latest.total).toLocaleString()} in expenses (${direction} ${Math.abs(change).toLocaleString()} vs prior).`,
      `Top category: ${(category?.[0]?.category__name || 'N/A')} — optimize this bucket to save more.`,
      `Net position: $${Number((summary?.income || 0) - (summary?.expense || 0)).toLocaleString()} (income vs expense).`,
    ]
  }, [monthly, category, summary])

  if (!loggedIn) return <div className="card">Please log in to view analytics.</div>
  if (error) return <div className="card">{error}</div>

  return (
    <div className="stack">
      <PageSection title="Analytics" subtitle="Clear, above-the-fold insights across your spend and income">
        <div className="section-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))' }}>
          <CategoryPieChart data={category} />
          <IncomeExpenseLineChart summary={summary} />
        </div>
      </PageSection>

      <PageSection gap={20}>
        <div className="section-grid" style={{ gridTemplateColumns: '2fr 1fr', alignItems: 'stretch' }}>
          <MonthlyExpensesChart data={monthly} />
          <InsightCard
            title="Insights"
            subtitle="Auto-generated highlights"
            items={insights}
          />
        </div>
      </PageSection>
    </div>
  )
}
