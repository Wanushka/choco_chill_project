// ChocoChill-Frontend/src/components/Common/Header.jsx

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Header.css'; // Component-specific styles

const Header = () => {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();
  const userMenuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  // Check if user has manager/admin privileges
  const hasManagerAccess = user?.role === 'MANAGER' || user?.role === 'ADMIN';

  return (
    <header className="choco-header">
      <div className="logo">
        <Link to="/">🍦 ChocoChill POS</Link>
      </div>
      
      <nav className="nav-links">
        <Link to="/" className="nav-link">POS Terminal</Link>
        {hasManagerAccess && (
          <>
            <Link to="/management" className="nav-link">Products</Link>
            <Link to="/reports" className="nav-link">Reports</Link>
          </>
        )}
      </nav>

      <div className="user-section" ref={userMenuRef}>
        <div className="user-info" onClick={toggleUserMenu}>
          <span className="user-name">
            {user?.firstName} {user?.lastName}
          </span>
          <span className="user-role">({user?.role})</span>
          <span className="dropdown-arrow">▼</span>
        </div>
        
        {showUserMenu && (
          <div className="user-menu">
            <div className="user-details">
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Role:</strong> {user?.role}</p>
            </div>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;