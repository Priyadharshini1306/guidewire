import React from 'react'
import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import { getRiskLevel, interpolateRiskColor } from '../../utils/riskEngine.js'
import AnimatedNumber from '../../components/ui/AnimatedNumber.jsx'
import Badge from '../../components/ui/Badge.jsx'
import './RiskOrb.css'

const RADIUS = 95
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const RiskOrb = memo(function RiskOrb({ score }) {
  const riskInfo = useMemo(() => getRiskLevel(score), [score])
  const strokeColor = useMemo(() => interpolateRiskColor(score), [score])
  const strokeDashoffset = CIRCUMFERENCE * (1 - score / 100)
  const isHighRisk = score > 70

  return (
    <div className="risk-orb-container">
      <motion.div 
        className={`risk-orb ${isHighRisk ? 'pulse-active' : ''}`}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ '--risk-color': riskInfo.color }}
      >
        <svg 
          className="risk-orb-svg" 
          width="220" 
          height="220" 
          viewBox="0 0 220 220"
        >
          {/* Background ring */}
          <circle
            cx="110"
            cy="110"
            r={RADIUS}
            fill="none"
            stroke="var(--bg-elevated)"
            strokeWidth="8"
          />
          
          {/* Animated score ring */}
          <motion.circle
            cx="110"
            cy="110"
            r={RADIUS}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            transform="rotate(-90 110 110)"
            style={{
              filter: `drop-shadow(0 0 12px ${riskInfo.color})`
            }}
          />
        </svg>

        <div className="risk-orb-content">
          <div className="risk-score-value">
            <AnimatedNumber 
              value={score} 
              duration={1000} 
              delay={300}
              className="risk-score-number"
            />
          </div>
          <div className="risk-score-label">RISK SCORE</div>
          <Badge 
            label={riskInfo.level} 
            variant={riskInfo.level.toLowerCase()} 
            icon={riskInfo.emoji}
          />
        </div>
      </motion.div>

      {/* Mini metric pills */}
      <div className="metric-pills">
        <div className="metric-pill">
          <span className="metric-icon">🌧</span>
          <span className="metric-value">18mm</span>
        </div>
        <div className="metric-pill">
          <span className="metric-icon">🌡</span>
          <span className="metric-value">38°C</span>
        </div>
        <div className="metric-pill">
          <span className="metric-icon">💨</span>
          <span className="metric-value">AQI 187</span>
        </div>
      </div>
    </div>
  )
})

export default RiskOrb
