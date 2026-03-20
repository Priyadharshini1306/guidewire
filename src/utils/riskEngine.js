export function calculateRiskScore({ rainfall, temperature, aqi, humidity }) {
  const rainScore = Math.min(rainfall / 30, 1) * 35
  const heatScore = Math.max(0, (temperature - 30) / 15) * 30
  const aqiScore = Math.min(aqi / 400, 1) * 25
  const humScore = Math.min(humidity / 100, 1) * 10
  return Math.round(rainScore + heatScore + aqiScore + humScore)
}

export function getRiskLevel(score) {
  if (score <= 30) return { level: "Low", color: "#22C97A", emoji: "🟢" }
  if (score <= 55) return { level: "Medium", color: "#F5A623", emoji: "🟡" }
  if (score <= 75) return { level: "High", color: "#FF4757", emoji: "🔴" }
  return { level: "Critical", color: "#FF2D55", emoji: "🚨" }
}

export function calculatePremium(basePremium, riskScore, factor) {
  return Math.round(basePremium + (riskScore * factor))
}

export function checkTrigger(condition, current, threshold) {
  const proximity = (current / threshold) * 100
  return { triggered: current >= threshold, proximity: Math.min(proximity, 100) }
}

export function getRiskColor(score) {
  if (score <= 30) return "#22C97A"
  if (score <= 55) return "#F5A623"
  if (score <= 75) return "#FF4757"
  return "#FF2D55"
}

export function getGlowClass(score) {
  if (score <= 30) return "glow-low"
  if (score <= 55) return "glow-medium"
  if (score <= 75) return "glow-high"
  return "glow-critical"
}

export function interpolateRiskColor(score) {
  const colors = [
    { pos: 0, r: 34, g: 201, b: 122 },
    { pos: 30, r: 34, g: 201, b: 122 },
    { pos: 55, r: 245, g: 166, b: 35 },
    { pos: 75, r: 255, g: 71, b: 87 },
    { pos: 100, r: 255, g: 45, b: 85 }
  ]
  
  let lower = colors[0]
  let upper = colors[colors.length - 1]
  
  for (let i = 0; i < colors.length - 1; i++) {
    if (score >= colors[i].pos && score <= colors[i + 1].pos) {
      lower = colors[i]
      upper = colors[i + 1]
      break
    }
  }
  
  const range = upper.pos - lower.pos
  const t = range === 0 ? 0 : (score - lower.pos) / range
  
  const r = Math.round(lower.r + (upper.r - lower.r) * t)
  const g = Math.round(lower.g + (upper.g - lower.g) * t)
  const b = Math.round(lower.b + (upper.b - lower.b) * t)
  
  return `rgb(${r}, ${g}, ${b})`
}
