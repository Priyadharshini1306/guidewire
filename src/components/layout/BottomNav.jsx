import React from 'react'
import { memo } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import PulseRing from '../ui/PulseRing.jsx'
import './BottomNav.css'

const tabs = [
  { path: '/app/home', label: 'Home', icon: HomeIcon },
  { path: '/app/coverage', label: 'Coverage', icon: CoverageIcon },
  { path: '/app/insights', label: 'Insights', icon: InsightsIcon },
  { path: '/app/wallet', label: 'Wallet', icon: WalletIcon },
  { path: '/app/profile', label: 'Profile', icon: ProfileIcon },
]

function HomeIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path 
        d="M3 9L11 2L19 9V19C19 19.5304 18.7893 20.0391 18.4142 20.4142C18.0391 20.7893 17.5304 21 17 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V9Z" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        fill={active ? 'rgba(91,110,247,0.2)' : 'none'}
      />
      <path 
        d="M9 21V13H13V21" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CoverageIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path 
        d="M11 2L3 6V10C3 14.42 6.42 18.74 11 20C15.58 18.74 19 14.42 19 10V6L11 2Z" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        fill={active ? 'rgba(91,110,247,0.2)' : 'none'}
      />
      <path 
        d="M9 11L10.5 12.5L13.5 9.5" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  )
}

function InsightsIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path 
        d="M4 18V12" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <path 
        d="M10 18V8" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <path 
        d="M16 18V4" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
    </svg>
  )
}

function WalletIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect 
        x="2" y="5" width="18" height="14" rx="2" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2"
        fill={active ? 'rgba(91,110,247,0.2)' : 'none'}
      />
      <path 
        d="M16 12H16.01" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <path 
        d="M2 9H20" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2"
      />
    </svg>
  )
}

function ProfileIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle 
        cx="11" cy="7" r="4" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2"
        fill={active ? 'rgba(91,110,247,0.2)' : 'none'}
      />
      <path 
        d="M4 21C4 17.134 7.134 14 11 14C14.866 14 18 17.134 18 21" 
        stroke={active ? 'var(--accent)' : 'var(--text-muted)'} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
    </svg>
  )
}

const BottomNav = memo(function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const { riskData } = useApp()
  const isHighRisk = riskData.level === 'High' || riskData.level === 'Critical'

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-inner">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path
          const isHome = tab.path === '/app/home'

          if (isHome) {
            return (
              <NavLink
                to={tab.path}
                key={tab.path}
                className="nav-tab-home"
                onClick={() => navigate(tab.path)}
              >
                <motion.div 
                  className="home-button"
                  whileTap={{ scale: 0.95 }}
                >
                  {isHighRisk && isActive && (
                    <PulseRing color="#FF4757" size={56} active={true} />
                  )}
                  <div className="home-button-inner">
                    <tab.icon active={isActive} />
                  </div>
                </motion.div>
              </NavLink>
            )
          }

          return (
            <NavLink 
              to={tab.path} 
              key={tab.path} 
              className={`nav-tab ${isActive ? 'active' : ''}`}
              onClick={() => navigate(tab.path)}
            >
              <div className="nav-tab-icon">
                <tab.icon active={isActive} />
              </div>
              <AnimatePresence>
                {isActive && (
                  <motion.span 
                    className="nav-tab-label"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {tab.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && (
                <motion.div 
                  className="nav-tab-indicator"
                  layoutId="nav-indicator"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
})

export default BottomNav
