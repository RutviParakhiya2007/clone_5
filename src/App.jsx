import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import HistoryPage from './pages/HistoryPage'
import SedanPage from './pages/SedanPage'
import ServicePage from './pages/ServicePage'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/sedan" element={<SedanPage />} />
          <Route path="/service" element={<ServicePage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App