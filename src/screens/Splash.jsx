import React from 'react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './Splash.css'

const Splash = () => {
  const navigate = useNavigate()
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true)
      setTimeout(() => {
        navigate('/app/home', { replace: true })
      }, 300)
    }, 2500)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div 
          className="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="splash-content">
            <motion.div 
              className="splash-logo"
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <svg 
                width="80" 
                height="80" 
                viewBox="0 0 80 80" 
                fill="none"
                className="shield-icon"
              >
                <motion.path
                  d="M40 5L10 17V37C10 55 23 71 40 77C57 71 70 55 70 37V17L40 5Z"
                  stroke="url(#shieldGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="rgba(91,110,247,0.1)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                <motion.path
                  d="M30 40L36 46L50 32"
                  stroke="#22C97A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 1.2, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="shieldGradient" x1="10" y1="5" x2="70" y2="77" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#5B6EF7" />
                    <stop offset="1" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            <motion.h1 
              className="splash-title"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              SurakshaAI
            </motion.h1>

            <motion.p 
              className="splash-tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              Predict. Protect. Prosper.
            </motion.p>
          </div>

          <div className="splash-loader">
            <motion.div 
              className="loader-bar"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.2, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Splash
