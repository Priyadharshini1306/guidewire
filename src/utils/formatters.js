export function formatCurrency(amount, showSign = false) {
  const formatted = Math.abs(amount).toLocaleString('en-IN')
  if (showSign && amount !== 0) {
    return `${amount >= 0 ? '+' : '-'}₹${formatted}`
  }
  return `₹${formatted}`
}

export function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'short',
    year: 'numeric'
  })
}

export function formatTime(date) {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export function formatPercentage(value) {
  return `${Math.round(value)}%`
}

export function formatTemperature(temp) {
  return `${temp}°C`
}

export function formatRainfall(mm) {
  return `${mm}mm`
}

export function formatAQI(aqi) {
  return aqi.toString()
}

export function formatHumidity(humidity) {
  return `${humidity}%`
}

export function formatWindSpeed(speed) {
  return `${speed} km/h`
}
