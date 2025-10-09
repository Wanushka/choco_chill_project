// ChocoChill-Frontend/src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Header from './components/Common/Header';
import POSScreen from './pages/POSScreen/POSScreen';
import ProductManagement from './pages/Management/ProductManagement';
import ReportsPage from './pages/Reports/ReportsPage';
import './App.css'; 

// Component to handle authenticated routing
const AppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {isAuthenticated() && <Header />}
      <div className="main-content">
        <Routes>
          {/* Authentication Routes */}
          <Route 
            path="/login" 
            element={isAuthenticated() ? <Navigate to="/" replace /> : <Login />} 
          />
          <Route 
            path="/signup" 
            element={isAuthenticated() ? <Navigate to="/" replace /> : <Signup />} 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <POSScreen />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/management" 
            element={
              <ProtectedRoute>
                <ProductManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/reports" 
            element={
              <ProtectedRoute>
                <ReportsPage />
              </ProtectedRoute>
            } 
          />
          
          {/* Default redirect */}
          <Route 
            path="*" 
            element={
              isAuthenticated() ? 
                <Navigate to="/" replace /> : 
                <Navigate to="/login" replace />
            } 
          />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;