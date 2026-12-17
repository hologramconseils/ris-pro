import React from 'react'
import { AlertTriangle } from 'lucide-react'
import { CLOSURE_MESSAGE } from '../config/closure'

export default function ClosureBanner() {
  return (
    <div role="status" style={{ background: 'var(--warning-bg)', borderBottom: '1px solid rgba(217, 119, 6, 0.25)', padding: '0.75rem 0' }}>
      <div className="container" style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
        <AlertTriangle size={18} className="text-warning" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
        <p className="text-sm" style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.5' }}>{CLOSURE_MESSAGE}</p>
      </div>
    </div>
  )
}
