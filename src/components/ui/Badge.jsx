import React from 'react'
import { memo } from 'react'
import './Badge.css'

const variantStyles = {
  low: { bg: 'rgba(34, 201, 122, 0.15)', color: '#22C97A' },
  medium: { bg: 'rgba(245, 166, 35, 0.15)', color: '#F5A623' },
  high: { bg: 'rgba(255, 71, 87, 0.15)', color: '#FF4757' },
  critical: { bg: 'rgba(255, 45, 85, 0.15)', color: '#FF2D55' },
  active: { bg: 'rgba(34, 201, 122, 0.15)', color: '#22C97A' },
  accent: { bg: 'rgba(91, 110, 247, 0.15)', color: '#5B6EF7' },
  default: { bg: 'var(--bg-elevated)', color: 'var(--text-secondary)' }
}

const Badge = memo(function Badge({ 
  label, 
  variant = 'default',
  icon,
  className = ''
}) {
  const style = variantStyles[variant] || variantStyles.default

  return (
    <span 
      className={`badge ${className}`}
      style={{
        '--badge-bg': style.bg,
        '--badge-color': style.color
      }}
    >
      {icon && <span className="badge-icon">{icon}</span>}
      {label}
    </span>
  )
})

export default Badge
