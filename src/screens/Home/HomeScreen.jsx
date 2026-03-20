import React from 'react'
import { memo, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import { getGreeting } from '../../utils/formatters.js'
import RiskOrb from './RiskOrb.jsx'
import LiveConditionsBar from './LiveConditionsBar.jsx'
import IncomeProtectionCard from './IncomeProtectionCard.jsx'
import SmartRecoPanel from './SmartRecoPanel.jsx'
import WeeklySummaryStrip from './WeeklySummaryStrip.jsx'
import TriggerAlert from './TriggerAlert.jsx'
import BottomSheet from '../../components/ui/BottomSheet.jsx'
import Toast from '../../components/ui/Toast.jsx'
import './HomeScreen.css'

const HomeScreen = memo(function HomeScreen() {
  const { user, riskData, demoMode, setDemoMode, updateRiskScore, forceRainTrigger, forceAQITrigger, forceHeatTrigger, toast } = useApp()
  const [demoSheetOpen, setDemoSheetOpen] = useState(false)
  const [tapCount, setTapCount] = useState(0)
  const [lastTapTime, setLastTapTime] = useState(0)

  const handleLogoTap = useCallback(() => {
    const now = Date.now()
    if (now - lastTapTime < 500) {
      const newCount = tapCount + 1
      setTapCount(newCount)
      if (newCount >= 3) {
        setDemoMode(true)
        setDemoSheetOpen(true)
        setTapCount(0)
      }
    } else {
      setTapCount(1)
    }
    setLastTapTime(now)
  }, [tapCount, lastTapTime, setDemoMode])

  const handleRiskSliderChange = useCallback((e) => {
    updateRiskScore(parseInt(e.target.value))
  }, [updateRiskScore])

  return (
    <motion.div 
      className="home-screen screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Header */}
      <header className="home-header">
        <div className="header-left">
          <span className="greeting">{getGreeting()}, {user.name.split(' ')[0]}</span>
          <span className="location">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 0C4.2 0 2.7 1.5 2.7 3.3C2.7 5.7 6 9 6 9C6 9 9.3 5.7 9.3 3.3C9.3 1.5 7.8 0 6 0ZM6 4.5C5.25 4.5 4.5 3.75 4.5 3C4.5 2.25 5.25 1.5 6 1.5C6.75 1.5 7.5 2.25 7.5 3C7.5 3.75 6.75 4.5 6 4.5Z" fill="var(--text-secondary)"/>
            </svg>
            {user.city}
          </span>
        </div>
        <div className="header-right">
          <button className="logo-btn" onClick={handleLogoTap}>
            <span className="logo-text">SurakshaAI</span>
          </button>
          <button className="notification-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M16 7C16 5.67392 15.4732 4.40215 14.5355 3.46447C13.5979 2.52678 12.3261 2 11 2C9.67392 2 8.40215 2.52678 7.46447 3.46447C6.52678 4.40215 6 5.67392 6 7C6 13 4 15 4 15H18C18 15 16 13 16 7Z" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12.5 15C12.5 15.663 12.2366 16.2989 11.7678 16.7678C11.2989 17.2366 10.663 17.5 10 17.5C9.33696 17.5 8.70107 17.2366 8.23223 16.7678C7.76339 16.2989 7.5 15.663 7.5 15" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="notification-dot" />
          </button>
        </div>
      </header>

      {/* Trigger Alert */}
      <TriggerAlert />

      {/* Risk Orb - Hero */}
      <RiskOrb score={riskData.score} />

      {/* Live Conditions */}
      <LiveConditionsBar />

      {/* Income Protection Card */}
      <IncomeProtectionCard />

      {/* Smart Recommendations */}
      <SmartRecoPanel />

      {/* Weekly Summary */}
      <WeeklySummaryStrip />

      {/* Demo Mode Bottom Sheet */}
      <BottomSheet 
        isOpen={demoSheetOpen} 
        onClose={() => setDemoSheetOpen(false)}
        title="🎛 Demo Controls"
      >
        <div className="demo-controls">
          <div className="demo-section">
            <label className="demo-label">Risk Score: {riskData.score}</label>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={riskData.score}
              onChange={handleRiskSliderChange}
              className="demo-slider"
            />
            <div className="demo-slider-labels">
              <span>Low</span>
              <span>Critical</span>
            </div>
          </div>

          <div className="demo-section">
            <label className="demo-label">Force Triggers</label>
            <div className="demo-buttons">
              <button className="btn btn-secondary demo-btn" onClick={forceRainTrigger}>
                🌧️ Force Rain
              </button>
              <button className="btn btn-secondary demo-btn" onClick={forceAQITrigger}>
                💨 Force AQI
              </button>
              <button className="btn btn-secondary demo-btn" onClick={forceHeatTrigger}>
                🌡️ Force Heat
              </button>
            </div>
          </div>

          <div className="demo-note">
            Use these controls to demonstrate live risk updates and trigger payouts.
          </div>
        </div>
      </BottomSheet>

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </motion.div>
  )
})

export default HomeScreen
