import React from 'react'
import { memo, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './Toast.css'

const typeStyles = {
  success: {
    bg: 'rgba(34, 201, 122, 0.15)',
    border: 'rgba(34, 201, 122, 0.3)',
    color: '#22C97A'
  },
  error: {
    bg: 'rgba(255, 71, 87, 0.15)',
    border: 'rgba(255, 71, 87, 0.3)',
    color: '#FF4757'
  },
  info: {
    bg: 'rgba(91, 110, 247, 0.15)',
    border: 'rgba(91, 110, 247, 0.3)',
    color: '#5B6EF7'
  }
}

const Toast = memo(function Toast({ 
  message, 
  type = 'info', 
  duration = 3000,
  onClose 
}) {
  const [isVisible, setIsVisible] = useState(true)
  const style = typeStyles[type] || typeStyles.info

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onClose?.()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  return createPortal(
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="toast"
          style={{
            '--toast-bg': style.bg,
            '--toast-border': style.border,
            '--toast-color': style.color
          }}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.3 }}
        >
          <span className="toast-message">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
})

export default Toast
