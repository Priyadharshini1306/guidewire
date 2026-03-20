import React from 'react'
import { memo } from 'react'
import { motion } from 'framer-motion'
import './PulseRing.css'

const PulseRing = memo(function PulseRing({ 
  color = '#FF4757', 
  size = 56, 
  active = true 
}) {
  if (!active) return null

  return (
    <div className="pulse-ring-container" style={{ width: size, height: size }}>
      <motion.div
        className="pulse-ring ring-1"
        style={{ borderColor: color }}
        animate={{
          scale: [1, 1.8],
          opacity: [0.6, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeOut'
        }}
      />
      <motion.div
        className="pulse-ring ring-2"
        style={{ borderColor: color }}
        animate={{
          scale: [1, 1.8],
          opacity: [0.6, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeOut',
          delay: 0.6
        }}
      />
      <motion.div
        className="pulse-ring ring-3"
        style={{ borderColor: color }}
        animate={{
          scale: [1, 1.8],
          opacity: [0.6, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeOut',
          delay: 1.2
        }}
      />
    </div>
  )
})

export default PulseRing
