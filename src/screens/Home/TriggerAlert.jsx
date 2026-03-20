import React from 'react'
import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import './TriggerAlert.css'

const TriggerAlert = memo(function TriggerAlert() {
  const { triggers } = useApp()
  const [isExpanded, setIsExpanded] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  const nearThresholdTriggers = triggers.filter(t => t.proximity > 90)
  
  if (nearThresholdTriggers.length === 0 || isDismissed) return null

  const primaryTrigger = nearThresholdTriggers[0]

  return (
    <AnimatePresence>
      <motion.div 
        className={`trigger-alert ${isExpanded ? 'expanded' : ''}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="alert-header">
          <span className="alert-icon">⚠️</span>
          <span className="alert-message">
            {primaryTrigger.condition} approaching payout trigger — {primaryTrigger.proximity}% of threshold
          </span>
          <button 
            className="alert-dismiss"
            onClick={(e) => {
              e.stopPropagation()
              setIsDismissed(true)
            }}
          >
            ✕
          </button>
        </div>

        {isExpanded && (
          <motion.div 
            className="alert-details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {nearThresholdTriggers.map(trigger => (
              <div key={trigger.condition} className="alert-trigger-row">
                <span className="trigger-name">{trigger.condition}</span>
                <div className="trigger-bar">
                  <div 
                    className="trigger-bar-fill"
                    style={{ width: `${trigger.proximity}%` }}
                  />
                </div>
                <span className="trigger-proximity">{trigger.proximity}%</span>
              </div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
})

export default TriggerAlert
