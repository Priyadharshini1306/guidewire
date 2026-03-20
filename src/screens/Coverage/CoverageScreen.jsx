import React from 'react'
import { memo, useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import GlowCard from '../../components/ui/GlowCard.jsx'
import AnimatedNumber from '../../components/ui/AnimatedNumber.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Toast from '../../components/ui/Toast.jsx'
import { calculatePremium, getRiskColor } from '../../utils/riskEngine.js'
import { formatCurrency, formatDate } from '../../utils/formatters.js'
import './CoverageScreen.css'

const CoverageScreen = memo(function CoverageScreen() {
  const { policy, riskData, triggers, plans, selectPlan, showToast } = useApp()
  const [selectedPlanId, setSelectedPlanId] = useState(policy.plan.toLowerCase())
  const [isActivating, setIsActivating] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const activateTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (activateTimerRef.current) clearTimeout(activateTimerRef.current)
    }
  }, [])

  const handleActivate = useCallback(() => {
    setIsActivating(true)
    if (activateTimerRef.current) clearTimeout(activateTimerRef.current)
    activateTimerRef.current = setTimeout(() => {
      selectPlan(selectedPlanId)
      setShowSuccess(true)
      setIsActivating(false)
      showToast('Coverage activated successfully!', 'success')
    }, 1500)
  }, [selectedPlanId, selectPlan, showToast])

  const selectedPlan = plans.find(p => p.id === selectedPlanId)
  const calculatedPremium = calculatePremium(
    selectedPlan?.basePremium || 0,
    riskData.score,
    selectedPlan?.factor || 0.25
  )

  return (
    <motion.div 
      className="coverage-screen screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Active Policy Card */}
      {policy.active && (
        <GlowCard className="active-policy-card" score={riskData.score}>
          <div className="policy-header">
            <Badge label={policy.plan} variant="accent" />
            <div className="policy-status">
              <span className="status-dot" />
              <span className="status-text">Active</span>
            </div>
          </div>

          <div className="policy-coverage">
            <AnimatedNumber 
              value={policy.coverageAmount} 
              prefix="₹" 
              className="coverage-amount"
            />
            <span className="coverage-period">/week coverage</span>
          </div>

          <div className="policy-details">
            <div className="policy-detail">
              <span className="detail-label">Days remaining</span>
              <span className="detail-value">{policy.daysRemaining}</span>
            </div>
            <div className="policy-detail">
              <span className="detail-label">Premium</span>
              <span className="detail-value">{formatCurrency(policy.premium)}/wk</span>
            </div>
          </div>

          <div className="policy-dates">
            <span>{formatDate(policy.startDate)} – {formatDate(policy.endDate)}</span>
          </div>
        </GlowCard>
      )}

      {/* Risk Score Gauge */}
      <div className="risk-gauge-section">
        <h3 className="section-title">Risk Score</h3>
        <div className="risk-gauge">
          <div className="gauge-bar">
            <div className="gauge-gradient" />
            <motion.div 
              className="gauge-marker"
              animate={{ left: `${riskData.score}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <span className="marker-value">{riskData.score}</span>
            </motion.div>
          </div>
          <div className="gauge-labels">
            <span>Low Risk</span>
            <span>Critical</span>
          </div>
        </div>
        <p className="gauge-note">Your premium adjusts dynamically based on this score.</p>
      </div>

      {/* Trigger Proximity Panel */}
      <div className="trigger-panel">
        <h3 className="section-title">Payout Triggers — monitoring live</h3>
        <div className="trigger-list">
          {triggers.map((trigger, index) => (
            <motion.div 
              key={trigger.condition}
              className={`trigger-row ${trigger.proximity > 85 ? 'near-threshold' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="trigger-info">
                <span className="trigger-name">{trigger.condition}</span>
                <span className="trigger-current">
                  {trigger.current}{trigger.unit} / {trigger.threshold}
                </span>
              </div>
              <div className="trigger-bar-container">
                <div 
                  className="trigger-bar-fill"
                  style={{ 
                    width: `${trigger.proximity}%`,
                    background: trigger.proximity > 85 ? '#FF4757' : '#22C97A'
                  }}
                />
              </div>
              <span className="trigger-proximity">{trigger.proximity}%</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Plan Selection */}
      <div className="plan-section">
        <h3 className="section-title">Choose Your Plan</h3>
        <div className="plan-list">
          {plans.map((plan, index) => {
            const premium = calculatePremium(plan.basePremium, riskData.score, plan.factor)
            const isSelected = selectedPlanId === plan.id

            return (
              <motion.div
                key={plan.id}
                className={`plan-card ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedPlanId(plan.id)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="plan-header">
                  <span className="plan-name">{plan.name}</span>
                  {plan.recommended && (
                    <Badge label="Recommended" variant="accent" />
                  )}
                </div>

                <div className="plan-coverage">
                  <AnimatedNumber 
                    value={plan.coverageAmount} 
                    prefix="₹" 
                    className="plan-coverage-value"
                  />
                  <span className="plan-coverage-label">/week</span>
                </div>

                <div className="plan-premium">
                  <span className="premium-label">Your risk-adjusted premium:</span>
                  <span className="premium-value">{formatCurrency(premium)}/wk</span>
                </div>

                <div className="plan-features">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="plan-feature">
                      <span className="feature-icon">{feature.icon}</span>
                      <span className="feature-text">{feature.text}</span>
                    </div>
                  ))}
                </div>

                {isSelected && (
                  <div className="plan-check">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="9" stroke="var(--accent)" strokeWidth="2" fill="rgba(91,110,247,0.2)"/>
                      <path d="M6 10L9 13L14 7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* CTA Button */}
      <motion.button
        className="activate-btn btn btn-primary"
        onClick={handleActivate}
        disabled={isActivating}
        whileTap={{ scale: 0.98 }}
      >
        {isActivating ? (
          <span className="activating">
            <span className="spinner" />
            Activating...
          </span>
        ) : (
          <>
            Activate {selectedPlan?.name} Coverage — {formatCurrency(calculatedPremium)}/wk
          </>
        )}
      </motion.button>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            className="success-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="success-check"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="38" stroke="#22C97A" strokeWidth="4" fill="rgba(34,201,122,0.1)"/>
                <motion.path
                  d="M24 40L35 51L56 30"
                  stroke="#22C97A"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showSuccess && (
        <Toast message="Coverage activated!" type="success" onClose={() => setShowSuccess(false)} />
      )}
    </motion.div>
  )
})

export default CoverageScreen
