import React from 'react'
import { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import GlowCard from '../../components/ui/GlowCard.jsx'
import AnimatedNumber from '../../components/ui/AnimatedNumber.jsx'
import Badge from '../../components/ui/Badge.jsx'
import { formatCurrency } from '../../utils/formatters.js'
import './IncomeProtectionCard.css'

const IncomeProtectionCard = memo(function IncomeProtectionCard() {
  const navigate = useNavigate()
  const { policy, riskData } = useApp()

  const daysCovered = 7 - policy.daysRemaining
  const progressPercent = (daysCovered / 7) * 100

  return (
    <GlowCard 
      className="income-protection-card"
      score={riskData.score}
      onClick={() => navigate('/app/coverage')}
    >
      <div className="protection-header">
        <span className="protection-label">Protected This Week</span>
        <div className="protection-amount">
          <AnimatedNumber 
            value={policy.weeklyProtected} 
            prefix="₹" 
            duration={800}
            className="protection-value"
          />
        </div>
      </div>

      <div className="protection-today">
        Today's coverage: {formatCurrency(policy.dailyCoverage)}
      </div>

      <div className="protection-progress">
        <div className="progress-bar">
          <motion.div 
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          />
        </div>
        <div className="progress-labels">
          <span>{daysCovered} days covered</span>
          <span>{policy.daysRemaining} days left</span>
        </div>
      </div>

      <div className="protection-footer">
        <Badge label={`Policy: ${policy.plan}`} variant="accent" />
        <Badge label="Active ✓" variant="active" />
      </div>
    </GlowCard>
  )
})

export default IncomeProtectionCard
