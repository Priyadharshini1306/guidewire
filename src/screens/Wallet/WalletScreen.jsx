import React from 'react'
import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext.jsx'
import GlowCard from '../../components/ui/GlowCard.jsx'
import AnimatedNumber from '../../components/ui/AnimatedNumber.jsx'
import BottomSheet from '../../components/ui/BottomSheet.jsx'
import { formatCurrency, formatDate } from '../../utils/formatters.js'
import './WalletScreen.css'

const WalletScreen = memo(function WalletScreen() {
  const { wallet, transactions } = useApp()
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const handleTransactionClick = (transaction) => {
    setSelectedTransaction(transaction)
    setSheetOpen(true)
  }

  return (
    <motion.div 
      className="wallet-screen screen"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Balance Hero */}
      <div className="balance-hero">
        <div className="balance-pattern" />
        <div className="balance-content">
          <span className="balance-label">Protection Wallet</span>
          <div className="balance-amount">
            <AnimatedNumber 
              value={wallet.balance} 
              prefix="ₕ" 
              duration={800}
              className="balance-value"
            />
          </div>
          <span className="balance-month">
            {formatCurrency(wallet.thisMonth)} protected this month
          </span>
          <div className="balance-actions">
            <button className="btn btn-primary">Withdraw to UPI</button>
            <button className="btn btn-secondary">View History</button>
          </div>
        </div>
      </div>

      {/* Pending Payout Alert */}
      {wallet.pendingPayout > 0 && (
        <motion.div 
          className="pending-payout"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="payout-shimmer" />
          <div className="payout-content">
            <span className="payout-amount">{formatCurrency(wallet.pendingPayout)} payout processing</span>
            <div className="payout-progress">
              <div className="progress-steps">
                <span className="step completed">Validating</span>
                <span className="step current">Processed</span>
                <span className="step">Credited</span>
              </div>
              <div className="progress-dots">
                <span className="dot completed" />
                <span className="dot current" />
                <span className="dot" />
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Transaction Feed */}
      <div className="transaction-section">
        <h3 className="section-title">Transaction History</h3>
        <div className="transaction-list">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              className="transaction-row"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleTransactionClick(transaction)}
              whileTap={{ scale: 0.98 }}
            >
              <div className={`transaction-icon ${transaction.type}`}>
                {transaction.type === 'payout' ? '↓' : '↑'}
              </div>
              <div className="transaction-info">
                <span className="transaction-label">{transaction.label}</span>
                {transaction.trigger && (
                  <span className="transaction-trigger">{transaction.trigger}</span>
                )}
              </div>
              <div className="transaction-right">
                <span className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'payout' ? '+' : ''}{formatCurrency(transaction.amount)}
                </span>
                <span className="transaction-date">{formatDate(transaction.date)}</span>
              </div>
              {transaction.type === 'payout' && (
                <span className="auto-triggered-badge">⚡ Auto</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Linked Account */}
      <div className="linked-account">
        <div className="account-info">
          <span className="account-label">Linked UPI</span>
          <span className="account-value">arjun.kumar@ybl</span>
        </div>
        <button className="edit-btn">Edit</button>
      </div>

      {/* Transaction Detail Bottom Sheet */}
      <BottomSheet 
        isOpen={sheetOpen} 
        onClose={() => setSheetOpen(false)}
        title="Transaction Details"
      >
        {selectedTransaction && (
          <div className="transaction-detail">
            <div className={`detail-icon ${selectedTransaction.type}`}>
              {selectedTransaction.type === 'payout' ? '↓' : '↑'}
            </div>
            <div className="detail-amount">
              {selectedTransaction.type === 'payout' ? '+' : ''}{formatCurrency(selectedTransaction.amount)}
            </div>
            <div className="detail-label">{selectedTransaction.label}</div>
            
            {selectedTransaction.trigger && (
              <div className="detail-trigger-info">
                <div className="trigger-row">
                  <span className="trigger-label">Trigger:</span>
                  <span className="trigger-value">{selectedTransaction.trigger}</span>
                </div>
                <div className="trigger-row">
                  <span className="trigger-label">Payout:</span>
                  <span className="trigger-value">{formatCurrency(Math.abs(selectedTransaction.amount))}</span>
                </div>
                <div className="trigger-row">
                  <span className="trigger-label">Status:</span>
                  <span className="trigger-value status-completed">Completed</span>
                </div>
                <div className="trigger-row">
                  <span className="trigger-label">Date:</span>
                  <span className="trigger-value">{formatDate(selectedTransaction.date)}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </BottomSheet>
    </motion.div>
  )
})

export default WalletScreen
