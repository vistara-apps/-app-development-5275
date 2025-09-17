import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Resources from './pages/Resources'
import Optimization from './pages/Optimization'
import CloudAccounts from './pages/CloudAccounts'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'resources':
        return <Resources />
      case 'optimization':
        return <Optimization />
      case 'accounts':
        return <CloudAccounts />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </AppShell>
  )
}

export default App