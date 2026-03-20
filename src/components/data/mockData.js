export const mockUser = {
  name: "Arjun Kumar",
  age: 28,
  city: "Chennai",
  workType: "Zomato",
  workHours: "10AM–8PM",
  avatar: null,
  phone: "+91 98765 43210",
  upiId: "arjun.kumar@ybl",
  joinedDate: "2024-11-01"
}

export const mockRiskData = {
  score: 73,
  level: "High",
  rainfall: 18,
  temperature: 38,
  aqi: 187,
  humidity: 82,
  windSpeed: 14,
  rainProbability: 78,
  lastUpdated: new Date()
}

export const mockPolicy = {
  active: true,
  plan: "Standard",
  coverageAmount: 2500,
  premium: 120,
  dailyCoverage: 357,
  daysRemaining: 4,
  weeklyProtected: 1428,
  startDate: "2025-03-17",
  endDate: "2025-03-23"
}

export const mockTriggers = [
  { condition: "Rainfall", threshold: "20mm", current: 18, unit: "mm", proximity: 90 },
  { condition: "AQI", threshold: "200", current: 187, unit: "", proximity: 94 },
  { condition: "Heat", threshold: "40°C", current: 38, unit: "°C", proximity: 95 }
]

export const mockWallet = {
  balance: 4820,
  thisMonth: 2400,
  totalEarned: 12650,
  pendingPayout: 357
}

export const mockTransactions = [
  { id: 1, type: "payout", label: "Rain trigger payout", amount: 357, date: "2025-03-19", status: "completed", trigger: "Rainfall 22mm" },
  { id: 2, type: "payout", label: "AQI trigger payout", amount: 357, date: "2025-03-17", status: "completed", trigger: "AQI 312" },
  { id: 3, type: "premium", label: "Weekly premium", amount: -120, date: "2025-03-17", status: "deducted", trigger: null },
  { id: 4, type: "payout", label: "Heat trigger payout", amount: 357, date: "2025-03-14", status: "completed", trigger: "Temp 41°C" },
  { id: 5, type: "premium", label: "Weekly premium", amount: -120, date: "2025-03-10", status: "deducted", trigger: null },
  { id: 6, type: "payout", label: "Rain trigger payout", amount: 357, date: "2025-03-08", status: "completed", trigger: "Rainfall 28mm" },
]

export const mockWeeklyStats = {
  daysWorked: 5,
  daysDisrupted: 2,
  claimsTriggered: 2,
  earningsSaved: 714,
  avgDailyEarnings: 850
}

export const mockEarningsHistory = [
  { day: "Mon", earned: 820, protected: 0 },
  { day: "Tue", earned: 0, protected: 357 },
  { day: "Wed", earned: 910, protected: 0 },
  { day: "Thu", earned: 780, protected: 0 },
  { day: "Fri", earned: 0, protected: 357 },
  { day: "Sat", earned: 1050, protected: 0 },
  { day: "Sun", earned: 930, protected: 0 },
]

export const mockHourlyRisk = [
  { hour: "6AM", risk: 22 }, { hour: "7AM", risk: 28 },
  { hour: "8AM", risk: 35 }, { hour: "9AM", risk: 42 },
  { hour: "10AM", risk: 55 }, { hour: "11AM", risk: 63 },
  { hour: "12PM", risk: 71 }, { hour: "1PM", risk: 78 },
  { hour: "2PM", risk: 85 }, { hour: "3PM", risk: 88 },
  { hour: "4PM", risk: 82 }, { hour: "5PM", risk: 73 },
  { hour: "6PM", risk: 60 }, { hour: "7PM", risk: 45 },
  { hour: "8PM", risk: 32 }, { hour: "9PM", risk: 24 },
]

export const mockSmartRecos = [
  { id: 1, type: "warning", icon: "☁️", message: "Avoid working 1PM–4PM today", reason: "Rainfall 78% likely" },
  { id: 2, type: "tip", icon: "⚡", message: "Best window: 6AM–10AM", reason: "Low risk score 28" },
  { id: 3, type: "alert", icon: "💨", message: "AQI approaching trigger threshold", reason: "187 / 200 limit" },
]

export const mockPlans = [
  {
    id: "basic",
    name: "Basic",
    coverageAmount: 1500,
    dailyCoverage: 214,
    basePremium: 50,
    factor: 0.15,
    features: [
      { icon: "🌧️", text: "Rainfall protection" },
      { icon: "💰", text: "₹214/day coverage" },
      { icon: "⚡", text: "Instant payouts" }
    ]
  },
  {
    id: "standard",
    name: "Standard",
    coverageAmount: 2500,
    dailyCoverage: 357,
    basePremium: 120,
    factor: 0.25,
    recommended: true,
    features: [
      { icon: "🌧️", text: "Rainfall + AQI protection" },
      { icon: "🌡️", text: "Heat wave coverage" },
      { icon: "⚡", text: "Instant payouts" }
    ]
  },
  {
    id: "pro",
    name: "Pro",
    coverageAmount: 4000,
    dailyCoverage: 571,
    basePremium: 220,
    factor: 0.40,
    features: [
      { icon: "🛡️", text: "Full environmental coverage" },
      { icon: "📊", text: "Priority support" },
      { icon: "⚡", text: "Instant + bonus payouts" }
    ]
  }
]
