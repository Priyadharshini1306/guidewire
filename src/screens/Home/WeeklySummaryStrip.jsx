import React from 'react'
import { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import AnimatedNumber from '../../components/ui/AnimatedNumber.jsx'
import { formatCurrency } from '../../utils/formatters.js'
import './WeeklySummaryStrip.css'

const WeeklySummaryStrip = memo(function WeeklySummaryStrip() {
  const navigate = useNavigate()
  const { weeklyStats } = useApp()

  const stats = [
    { label: 'Days Worked', value: weeklyStats.daysWorked, suffix: '' },
    { label: 'Disrupted', value: weeklyStats.daysDisrupted, suffix: '' },
    { label: 'Claims', value: weeklyStats.claimsTriggered, suffix: '' },
    { label: 'Saved', value: weeklyStats.earningsSaved, prefix: '₹' }
  ]

  return (
    <div className="weekly-summary">
      <div className="weekly-summary-scroll scroll-x hide-scrollbar">
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.label}
            className="stat-chip"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            onClick={() => navigate('/app/insights')}
            whileTap={{ scale: 0.98 }}
          >
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value mono">
              <AnimatedNumber 
                value={stat.value} 
                prefix={stat.prefix || ''} 
                suffix={stat.suffix || ''}
                duration={600}
                delay={index * 80}
              />
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
})

export default WeeklySummaryStrip
