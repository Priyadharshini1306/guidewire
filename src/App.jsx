import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SplashScreen from './screens/Splash.jsx'
import HomeScreen from './screens/Home/HomeScreen.jsx'
import CoverageScreen from './screens/Coverage/CoverageScreen.jsx'
import InsightsScreen from './screens/Insights/InsightsScreen.jsx'
import WalletScreen from './screens/Wallet/WalletScreen.jsx'
import ProfileScreen from './screens/Profile/ProfileScreen.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import { AppProvider, useApp } from './contexts/AppContext.jsx'
import Toast from './components/ui/Toast.jsx'

function AppRoutes() {
  const { toast } = useApp()

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/splash" replace />} />
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/app" element={<AppLayout />}>
          <Route path="home" element={<HomeScreen />} />
          <Route path="coverage" element={<CoverageScreen />} />
          <Route path="insights" element={<InsightsScreen />} />
          <Route path="wallet" element={<WalletScreen />} />
          <Route path="profile" element={<ProfileScreen />} />
        </Route>
        <Route path="*" element={<Navigate to="/app/home" replace />} />
      </Routes>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  )
}
