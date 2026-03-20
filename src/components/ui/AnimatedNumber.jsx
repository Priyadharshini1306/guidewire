import React from 'react'
import { useState, useEffect, useRef, memo } from 'react'
import './AnimatedNumber.css'

const AnimatedNumber = memo(function AnimatedNumber({ 
  value, 
  prefix = '', 
  suffix = '', 
  duration = 1000,
  delay = 0,
  className = ''
}) {
  const [displayValue, setDisplayValue] = useState(0)
  const startTimeRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const startValue = 0
    const endValue = value
    const startTime = performance.now() + delay
    
    const animate = (currentTime) => {
      if (currentTime < startTime) {
        rafRef.current = requestAnimationFrame(animate)
        return
      }
      
      if (!startTimeRef.current) {
        startTimeRef.current = currentTime
      }
      
      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      
      const currentValue = Math.round(startValue + (endValue - startValue) * easeOut)
      setDisplayValue(currentValue)
      
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }
    
    rafRef.current = requestAnimationFrame(animate)
    
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [value, duration, delay])

  return (
    <span className={`animated-number mono ${className}`}>
      {prefix}{displayValue.toLocaleString('en-IN')}{suffix}
    </span>
  )
})

export default AnimatedNumber
