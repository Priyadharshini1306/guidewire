import React from 'react'
import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useApp } from '../../contexts/AppContext.jsx'
import GlowCard from '../../components/ui/GlowCard.jsx'
import AnimatedNumber from '../../components/ui/AnimatedNumber.jsx'
import { formatCurrency } from '../../utils/formatters.js'
import { mockEarningsHistory, mockHourlyRisk } from '../../components/data/mockData.js'
import './InsightsScreen.css'

const periodOptions = ['This Week', 'Last Week', 'This Month']

const getRiskColor = (risk) => {
  if (risk <= 30) return '#22C97A'
  if (risk <= 60) return '#F5A623'
  if (risk <= 80) return '#FF6B35'
  return '#FF4757'
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <div className="tooltip-day">{label}</div>
        {payload.map((entry, index) => (
          <div key={index} className="tooltip-row" style={{ color: entry.color }}>
            {entry.name}: ₹{entry.value}
          </div>
        ))}
      </div>
    )
  }
  return null
}

const InsightsScreen = memo(function InsightsScreen() {
  const { weeklyStats } = useApp()
  const [period, setPeriod] = useState('This Week')

  const stats = [
    { label: 'Days Worked', value: weeklyStats.daysWorked },
    { label: 'Disruptions', value: weeklyStats.daysDisrupted },
    { label: 'Claims', value: weeklyStats.claimsTriggered },
    { label: 'Saved', value: weeklyStats.earningsSaved, prefix: '₹' }
  ]

  return (
    <motion.div 
      className="insights-screen screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Period Selector */}
      <div className="period-selector">
        {periodOptions.map(option => (
          <button
            key={option}
            className={`period-btn ${period === option ? 'active' : ''}`}
            onClick={() => setPeriod(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Earnings Chart */}
      <div className="chart-section">
        <h3 className="section-title">Earnings vs Protection</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockEarningsHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="earnedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5B6EF7" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#5B6EF7" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="protectedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C97A" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#22C97A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="earned" 
                stroke="#5B6EF7" 
                strokeWidth={2}
                fill="url(#earnedGradient)"
                name="Earned"
              />
              <Area 
                type="monotone" 
                dataKey="protected" 
                stroke="#22C97A" 
                strokeWidth={2}
                fill="url(#protectedGradient)"
                name="Protected"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hourly Risk Heatmap */}
      <div className="heatmap-section">
        <h3 className="section-title">Best Time to Work</h3>
        <div className="heatmap-grid">
          {mockHourlyRisk.map((hour, index) => (
            <motion.div
              key={hour.hour}
              className="heatmap-cell"
              style={{ backgroundColor: getRiskColor(hour.risk) }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              title={`${hour.hour}: Risk ${hour.risk}`}
            >
              <span className="cell-hour">{hour.hour.replace('M', '')}</span>
            </motion.div>
          ))}
        </div>
        <div className="heatmap-legend">
          <div className="legend-gradient" />
          <div className="legend-labels">
            <span>Safe</span>
            <span>Caution</span>
            <span>Avoid</span>
          </div>
        </div>
        <div className="heatmap-recommendation">
          Recommended: Work between 6AM–10AM today (Avg risk: 32)
        </div>
      </div>

      {/* Work Efficiency Stats */}
      <div className="stats-section">
        <h3 className="section-title">Work Efficiency</h3>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <GlowCard key={stat.label} className="stat-card" animate={true}>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value mono">
                <AnimatedNumber 
                  value={stat.value}
                  prefix={stat.prefix || ''}
                  duration={600}
                  delay={index * 100}
                />
              </span>
            </GlowCard>
          ))}
        </div>
      </div>
    </motion.div>
  )
})

export default InsightsScreen
