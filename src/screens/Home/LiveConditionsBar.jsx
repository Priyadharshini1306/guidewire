import React from 'react'
import { memo } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import { getRiskColor } from '../../utils/riskEngine.js'
import './LiveConditionsBar.css'

const conditionIcons = {
  rainProbability: { icon: '🌧️', label: 'Rain Prob' },
  temperature: { icon: '🌡️', label: 'Temp' },
  aqi: { icon: '💨', label: 'AQI' },
  humidity: { icon: '💧', label: 'Humidity' },
  windSpeed: { icon: '🌬️', label: 'Wind' }
}

const getConditionColor = (key, value) => {
  switch (key) {
    case 'rainProbability':
      return value > 70 ? '#FF4757' : value > 40 ? '#F5A623' : '#22C97A'
    case 'temperature':
      return value > 38 ? '#FF4757' : value > 32 ? '#F5A623' : '#22C97A'
    case 'aqi':
      return value > 200 ? '#FF4757' : value > 100 ? '#F5A623' : '#22C97A'
    case 'humidity':
      return value > 80 ? '#F5A623' : '#22C97A'
    case 'windSpeed':
      return value > 20 ? '#F5A623' : '#22C97A'
    default:
      return '#22C97A'
  }
}

const formatValue = (key, value) => {
  switch (key) {
    case 'rainProbability':
      return `${value}%`
    case 'temperature':
      return `${value}°`
    case 'aqi':
      return value.toString()
    case 'humidity':
      return `${value}%`
    case 'windSpeed':
      return `${value}`
    default:
      return value.toString()
  }
}

const LiveConditionsBar = memo(function LiveConditionsBar() {
  const { riskData } = useApp()
  
  const conditions = [
    { key: 'rainProbability', value: riskData.rainProbability },
    { key: 'temperature', value: riskData.temperature },
    { key: 'aqi', value: riskData.aqi },
    { key: 'humidity', value: riskData.humidity },
    { key: 'windSpeed', value: riskData.windSpeed }
  ]

  return (
    <div className="live-conditions">
      <div className="live-conditions-scroll scroll-x hide-scrollbar">
        {conditions.map((condition, index) => {
          const config = conditionIcons[condition.key]
          const color = getConditionColor(condition.key, condition.value)
          
          return (
            <motion.div 
              key={condition.key}
              className="condition-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <span className="condition-icon">{config.icon}</span>
              <span className="condition-value mono" style={{ color }}>
                {formatValue(condition.key, condition.value)}
              </span>
              <span className="condition-label">{config.label}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
})

export default LiveConditionsBar
