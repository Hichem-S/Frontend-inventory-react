import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './components/layout/AdminLayout'
import Dashboard from './pages/Dashboard/Dashboard'
import EquipmentPage from './pages/Equipment'
import EquipmentDetail from './pages/Equipment/Detail'  // ← Add this import

function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={
        <AdminLayout>
          <Routes>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="equipment" element={<EquipmentPage />} />
            <Route path="equipment/:id" element={<EquipmentDetail />} />  {/* ← Add this route */}
            <Route path="stock" element={<div style={{ padding: '20px' }}>Stock Management - Coming Soon</div>} />
          </Routes>
        </AdminLayout>
      } />
      
      {/* Redirect root to admin dashboard */}
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  )
}

export default App