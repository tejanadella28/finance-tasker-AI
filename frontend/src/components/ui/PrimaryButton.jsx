import React from 'react'

export default function PrimaryButton({ children, loading, icon, ...props }) {
  return (
    <button className="btn-primary" disabled={loading || props.disabled} {...props}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
        {loading && <span className="pill" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>•••</span>}
        {icon}
        {children}
      </span>
    </button>
  )
}
