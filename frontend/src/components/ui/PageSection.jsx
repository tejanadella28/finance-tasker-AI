import React from 'react'

export default function PageSection({ title, subtitle, right, children, gap = 12 }) {
  return (
    <section style={{ marginBottom: gap + 8 }}>
      {(title || subtitle || right) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginBottom: 8 }}>
          <div>
            {title && <h2 className="section-title" style={{ margin: 0 }}>{title}</h2>}
            {subtitle && <p className="section-subtitle" style={{ margin: '4px 0 0' }}>{subtitle}</p>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  )
}
