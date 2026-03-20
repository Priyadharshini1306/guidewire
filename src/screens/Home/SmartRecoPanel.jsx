import React from 'react'
import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import BottomSheet from '../../components/ui/BottomSheet.jsx'
import './SmartRecoPanel.css'

const typeStyles = {
  warning: { borderColor: '#FF4757', bgColor: 'rgba(255, 71, 87, 0.1)' },
  tip: { borderColor: '#5B6EF7', bgColor: 'rgba(91, 110, 247, 0.1)' },
  alert: { borderColor: '#F5A623', bgColor: 'rgba(245, 166, 35, 0.1)' }
}

const SmartRecoPanel = memo(function SmartRecoPanel() {
  const { triggers } = useApp()
  const [selectedReco, setSelectedReco] = useState(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const handleRecoClick = (reco) => {
    setSelectedReco(reco)
    setSheetOpen(true)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  }

  return (
    <div className="smart-recos">
      <div className="section-header">
        <h3 className="section-title">Smart Recommendations</h3>
        <span className="ai-badge">AI</span>
      </div>

      <motion.div 
        className="recos-list"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {triggers.map((reco, index) => {
          const style = typeStyles[reco.type] || typeStyles.alert
          
          return (
            <motion.div
              key={reco.id}
              className="reco-card"
              style={{ 
                '--border-color': style.borderColor,
                '--bg-color': style.bgColor
              }}
              variants={itemVariants}
              onClick={() => handleRecoClick(reco)}
              whileTap={{ scale: 0.98 }}
            >
              <div className="reco-icon">{reco.icon}</div>
              <div className="reco-content">
                <div className="reco-message">{reco.message}</div>
                <div className="reco-reason">{reco.reason}</div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <BottomSheet 
        isOpen={sheetOpen} 
        onClose={() => setSheetOpen(false)}
        title="Recommendation Details"
      >
        {selectedReco && (
          <div className="reco-detail">
            <div className="reco-detail-icon">{selectedReco.icon}</div>
            <h4 className="reco-detail-message">{selectedReco.message}</h4>
            <p className="reco-detail-reason">{selectedReco.reason}</p>
            <div className="reco-detail-action">
              <button className="btn btn-primary">
                Apply Recommendation
              </button>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  )
})

export default SmartRecoPanel
