import React from 'react'
import { memo, useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Toast from '../../components/ui/Toast.jsx'
import { formatDate } from '../../utils/formatters.js'
import './ProfileScreen.css'

const ProfileScreen = memo(function ProfileScreen() {
  const { user, showToast } = useApp()
  const [thresholds, setThresholds] = useState({
    rainfall: 20,
    temperature: 40,
    aqi: 200
  })
  const [preferences, setPreferences] = useState({
    realTimeAlerts: true,
    autoRenew: true,
    smartNotifications: true,
    shareData: false
  })
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const handleThresholdChange = (key, value) => {
    setThresholds(prev => ({ ...prev, [key]: value }))
  }

  const handleToggle = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleEditProfile = () => {
    setToast({ message: 'Feature coming soon', type: 'info' })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 3000)
  }

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <motion.div 
      className="profile-screen screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* User Card */}
      <div className="user-card">
        <div className="user-avatar">
          <span className="avatar-initials">{getInitials(user.name)}</span>
        </div>
        <div className="user-info">
          <h2 className="user-name">{user.name}</h2>
          <div className="user-badges">
            <Badge label={user.workType} variant="accent" />
          </div>
          <span className="user-meta">{user.city} • Joined {formatDate(user.joinedDate)}</span>
        </div>
        <button className="edit-profile-btn" onClick={handleEditProfile}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M11.5 2.5C11.8333 2.16667 12.3333 2 12.8333 2C13.3333 2 13.8333 2.16667 14.1667 2.5C14.5 2.83333 14.6667 3.33333 14.6667 3.83333C14.6667 4.33333 14.5 4.83333 14.1667 5.16667L5 14.3333L2 15L2.66667 12L11.8333 2.83333L11.5 2.5Z" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Risk Sensitivity Controls */}
      <div className="settings-section">
        <h3 className="section-title">Custom Alert Thresholds</h3>
        <div className="threshold-list">
          <div className="threshold-item">
            <div className="threshold-header">
              <span className="threshold-label">Rainfall threshold</span>
              <span className="threshold-value">{thresholds.rainfall}mm</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="30" 
              value={thresholds.rainfall}
              onChange={(e) => handleThresholdChange('rainfall', parseInt(e.target.value))}
              className="threshold-slider"
            />
            <span className="threshold-note">Lower = more frequent payouts, higher premium</span>
          </div>

          <div className="threshold-item">
            <div className="threshold-header">
              <span className="threshold-label">Temperature threshold</span>
              <span className="threshold-value">{thresholds.temperature}°C</span>
            </div>
            <input 
              type="range" 
              min="35" 
              max="45" 
              value={thresholds.temperature}
              onChange={(e) => handleThresholdChange('temperature', parseInt(e.target.value))}
              className="threshold-slider"
            />
            <span className="threshold-note">Lower = more frequent payouts, higher premium</span>
          </div>

          <div className="threshold-item">
            <div className="threshold-header">
              <span className="threshold-label">AQI threshold</span>
              <span className="threshold-value">{thresholds.aqi}</span>
            </div>
            <input 
              type="range" 
              min="100" 
              max="400" 
              value={thresholds.aqi}
              onChange={(e) => handleThresholdChange('aqi', parseInt(e.target.value))}
              className="threshold-slider"
            />
            <span className="threshold-note">Lower = more frequent payouts, higher premium</span>
          </div>
        </div>
      </div>

      {/* Work Preferences */}
      <div className="settings-section">
        <h3 className="section-title">Work Preferences</h3>
        <div className="toggle-list">
          <div className="toggle-item">
            <span className="toggle-label">Enable real-time risk alerts</span>
            <button 
              className={`toggle-switch ${preferences.realTimeAlerts ? 'active' : ''}`}
              onClick={() => handleToggle('realTimeAlerts')}
            />
          </div>
          <div className="toggle-item">
            <span className="toggle-label">Auto-renew weekly coverage</span>
            <button 
              className={`toggle-switch ${preferences.autoRenew ? 'active' : ''}`}
              onClick={() => handleToggle('autoRenew')}
            />
          </div>
          <div className="toggle-item">
            <span className="toggle-label">Smart work time notifications</span>
            <button 
              className={`toggle-switch ${preferences.smartNotifications ? 'active' : ''}`}
              onClick={() => handleToggle('smartNotifications')}
            />
          </div>
          <div className="toggle-item">
            <span className="toggle-label">Share anonymized data</span>
            <button 
              className={`toggle-switch ${preferences.shareData ? 'active' : ''}`}
              onClick={() => handleToggle('shareData')}
            />
          </div>
        </div>
      </div>

      {/* App Settings */}
      <div className="settings-section">
        <h3 className="section-title">App Settings</h3>
        <div className="settings-list">
          <div className="settings-item">
            <span className="settings-label">Language</span>
            <select className="settings-select">
              <option>English</option>
              <option>தமிழ் (Tamil)</option>
              <option>हिन्दी (Hindi)</option>
            </select>
          </div>
          <div className="settings-item">
            <span className="settings-label">Notification time</span>
            <span className="settings-value">Morning summary at 7AM</span>
          </div>
        </div>
      </div>

      {/* Sign Out */}
      <button className="sign-out-btn">
        Sign Out
      </button>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </motion.div>
  )
})

export default ProfileScreen
