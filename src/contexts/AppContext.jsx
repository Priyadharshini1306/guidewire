import React from 'react'
import { createContext, useContext, useState, useCallback, useMemo, useRef, useEffect } from 'react'
import { 
  mockUser, 
  mockRiskData, 
  mockPolicy, 
  mockTriggers, 
  mockWallet, 
  mockTransactions,
  mockWeeklyStats,
  mockPlans
} from '../components/data/mockData.js'
import { calculateRiskScore, getRiskLevel } from '../utils/riskEngine.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user] = useState(mockUser)
  const [riskData, setRiskData] = useState(mockRiskData)
  const [policy, setPolicy] = useState(mockPolicy)
  const [wallet, setWallet] = useState(mockWallet)
  const [transactions, setTransactions] = useState(mockTransactions)
  const [weeklyStats] = useState(mockWeeklyStats)
  const [plans] = useState(mockPlans)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)
  const [demoMode, setDemoMode] = useState(false)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const updateRiskScore = useCallback((newScore) => {
    const score = Math.max(0, Math.min(100, newScore))
    const { level, color } = getRiskLevel(score)
    setRiskData(prev => ({
      ...prev,
      score,
      level,
      color
    }))
  }, [])

  const updateRiskConditions = useCallback((conditions) => {
    setRiskData(prev => ({
      ...prev,
      ...conditions,
      score: calculateRiskScore({
        rainfall: conditions.rainfall ?? prev.rainfall,
        temperature: conditions.temperature ?? prev.temperature,
        aqi: conditions.aqi ?? prev.aqi,
        humidity: conditions.humidity ?? prev.humidity
      })
    }))
  }, [])

  const triggerPayout = useCallback((type, amount = 357) => {
    const { level } = getRiskLevel(riskData.score)
    
    setWallet(prev => ({
      ...prev,
      balance: prev.balance + amount,
      thisMonth: prev.thisMonth + amount,
      totalEarned: prev.totalEarned + amount,
      pendingPayout: 0
    }))

    const newTransaction = {
      id: Date.now(),
      type: 'payout',
      label: `${type} trigger payout`,
      amount,
      date: new Date().toISOString().split('T')[0],
      status: 'completed',
      trigger: type === 'Rain' ? `Rainfall ${riskData.rainfall + 4}mm` : 
               type === 'AQI' ? `AQI ${riskData.aqi + 125}` :
               `Temp ${riskData.temperature + 3}°C`
    }

    setTransactions(prev => [newTransaction, ...prev])

    setToast({
      message: `⚡ Payout Triggered! ₹${amount} being credited...`,
      type: 'success'
    })

    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 3000)
  }, [riskData])

  const forceRainTrigger = useCallback(() => {
    setRiskData(prev => ({
      ...prev,
      rainfall: 22,
      score: calculateRiskScore({
        rainfall: 22,
        temperature: prev.temperature,
        aqi: prev.aqi,
        humidity: prev.humidity
      })
    }))
    triggerPayout('Rain')
  }, [triggerPayout])

  const forceAQITrigger = useCallback(() => {
    setRiskData(prev => ({
      ...prev,
      aqi: 312,
      score: calculateRiskScore({
        rainfall: prev.rainfall,
        temperature: prev.temperature,
        aqi: 312,
        humidity: prev.humidity
      })
    }))
    triggerPayout('AQI')
  }, [triggerPayout])

  const forceHeatTrigger = useCallback(() => {
    setRiskData(prev => ({
      ...prev,
      temperature: 41,
      score: calculateRiskScore({
        rainfall: prev.rainfall,
        temperature: 41,
        aqi: prev.aqi,
        humidity: prev.humidity
      })
    }))
    triggerPayout('Heat')
  }, [triggerPayout])

  const selectPlan = useCallback((planId) => {
    const plan = plans.find(p => p.id === planId)
    if (plan) {
      setPolicy(prev => ({
        ...prev,
        plan: plan.name,
        coverageAmount: plan.coverageAmount,
        dailyCoverage: plan.dailyCoverage,
        active: true
      }))
    }
  }, [plans])

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 3000)
  }, [])

  const value = useMemo(() => ({
    user,
    riskData,
    policy,
    wallet,
    transactions,
    weeklyStats,
    plans,
    triggers: mockTriggers,
    toast,
    demoMode,
    setDemoMode,
    updateRiskScore,
    updateRiskConditions,
    triggerPayout,
    forceRainTrigger,
    forceAQITrigger,
    forceHeatTrigger,
    selectPlan,
    showToast
  }), [
    user,
    riskData,
    policy,
    wallet,
    transactions,
    weeklyStats,
    plans,
    toast,
    demoMode,
    updateRiskScore,
    updateRiskConditions,
    triggerPayout,
    forceRainTrigger,
    forceAQITrigger,
    forceHeatTrigger,
    selectPlan,
    showToast
  ])

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export default AppContext
