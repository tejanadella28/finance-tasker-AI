import React from 'react'
import { Pie } from 'react-chartjs-2'
import 'chart.js/auto'
import ChartCard from './ui/ChartCard'

const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4']

export default function CategoryPieChart({ data = [] }) {
  const labels = data.map((d) => d['category__name'] || d.category__name)
  const totals = data.map((d) => Number(d.total))

  return (
    <ChartCard title="Category Spending" subtitle="Where your money goes at a glance">
      <Pie
        data={{
          labels,
          datasets: [
            {
              data: totals,
              backgroundColor: labels.map((_, idx) => colors[idx % colors.length]),
              borderWidth: 2,
              borderColor: '#fff',
            },
          ],
        }}
        options={{
          plugins: {
            legend: { position: 'bottom', align: 'center', labels: { usePointStyle: true } },
            tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.formattedValue}` } },
          },
        }}
        height={280}
      />
    </ChartCard>
  )
}
