import React from 'react'
import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav.jsx'

export default function AppLayout() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100dvh',
      position: 'relative'
    }}>
      <main style={{
        flex: 1,
        overflowY: 'auto',
        paddingBottom: '80px' /* Always clear BottomNav */
      }}>
        <Outlet /> {/* Child screen renders here */}
      </main>
      <BottomNav />
    </div>
  )
}

