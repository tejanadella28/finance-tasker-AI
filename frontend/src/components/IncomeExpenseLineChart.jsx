import React from 'react'
import { Line } from 'react-chartjs-2'
import 'chart.js/auto'
import ChartCard from './ui/ChartCard'

export default function IncomeExpenseLineChart({ summary }) {
  const income = Number(summary?.income || 0)
  const expense = Number(summary?.expense || 0)
  const gradientStops = {
    income: 'rgba(31, 58, 138, 0.18)',
    expense: 'rgba(209, 67, 67, 0.14)',
  }

  return (
    <ChartCard title="Income vs Expense" subtitle="Compare inflows vs outflows">
      <Line
        data={{
          labels: ['Income', 'Expense'],
          datasets: [
            {
              label: 'Amount',
              data: [income, expense],
              borderColor: '#1f3a8a',
              backgroundColor: [gradientStops.income, gradientStops.expense],
              tension: 0.45,
              fill: true,
              pointRadius: 6,
              pointHoverRadius: 8,
              pointBackgroundColor: ['#1f3a8a', '#d14343'],
              pointBorderWidth: 2,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { mode: 'index', intersect: false },
          },
          scales: { y: { beginAtZero: true, grid: { color: '#e5e7eb' } }, x: { grid: { display: false } } },
        }}
        height={280}
      />
    </ChartCard>
  )
}
