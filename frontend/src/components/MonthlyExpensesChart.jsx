import React from 'react'
import { Bar } from 'react-chartjs-2'
import 'chart.js/auto'
import ChartCard from './ui/ChartCard'

export default function MonthlyExpensesChart({ data = [] }) {
  const labels = data.map((d) => d.month?.slice(0, 7) || d.month)
  const totals = data.map((d) => Number(d.total))

  return (
    <ChartCard title="Monthly Expenses" subtitle="Track spend trajectory month over month">
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: 'Expenses',
              data: totals,
              backgroundColor: 'rgba(239, 68, 68, 0.18)',
              borderColor: '#ef4444',
              borderWidth: 2,
              borderRadius: 8,
              maxBarThickness: 32,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: true, position: 'top' } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#e5e7eb' } },
            x: { grid: { display: false } },
          },
        }}
        height={280}
      />
    </ChartCard>
  )
}
