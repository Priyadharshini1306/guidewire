import React from 'react'
import { memo } from 'react'
import { motion } from 'framer-motion'
import { getGlowClass, getRiskColor } from '../../utils/riskEngine.js'
import './GlowCard.css'

const intensityMap = {
  low: 0.6,
  medium: 0.8,
  high: 1
}

const GlowCard = memo(function GlowCard({ 
  children, 
  glowColor, 
  intensity = 'medium',
  score,
  className = '',
  onClick,
  animate = true
}) {
  const glowClass = score !== undefined ? getGlowClass(score) : ''
  const color = glowColor || (score !== undefined ? getRiskColor(score) : 'var(--accent)')
  const intensityValue = intensityMap[intensity] || 0.8

  const style = {
    '--glow-color': color,
    '--glow-intensity': intensityValue
  }

  return (
    <motion.div 
      className={`glow-card ${glowClass} ${className}`}
      style={style}
      onClick={onClick}
      initial={animate ? { opacity: 0, y: 16 } : false}
      animate={animate ? { opacity: 1, y: 0 } : false}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={onClick ? { scale: 1.01 } : {}}
      whileTap={onClick ? { scale: 0.99 } : {}}
    >
      <div className="glow-card-inner">
        {children}
      </div>
    </motion.div>
  )
})

export default GlowCard
