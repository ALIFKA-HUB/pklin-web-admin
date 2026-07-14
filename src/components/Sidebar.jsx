import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Dropdown state for Data Master
  const [isMasterOpen, setIsMasterOpen] = useState(false);

  // Auto-open Data Master if active page is inside it
  useEffect(() => {
    if (['/siswa', '/guru', '/industri'].includes(location.pathname)) {
      setIsMasterOpen(true);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-logo">
          PKL<span>in</span>
        </div>
        
        <nav className="sidebar-menu">
          {/* Dashboard */}
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => `sidebar-item ${isActive ? 'active-db' : ''}`}
          >
            <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9" rx="1" />
              <rect x="14" y="3" width="7" height="5" rx="1" />
              <rect x="14" y="12" width="7" height="9" rx="1" />
              <rect x="3" y="16" width="7" height="5" rx="1" />
            </svg>
            <span>Dashboard</span>
          </NavLink>

          {/* Data Master Header Dropdown */}
          <button 
            onClick={() => setIsMasterOpen(!isMasterOpen)}
            className={`sidebar-item sidebar-dropdown-header ${['/siswa', '/guru', '/industri'].includes(location.pathname) ? 'parent-active' : ''}`}
          >
            <div className="sidebar-dropdown-left">
              <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>
              </svg>
              <span>Data Master</span>
            </div>
            <svg 
              className={`sidebar-chevron ${isMasterOpen ? 'open' : ''}`} 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>

          {/* Data Master Dropdown Sub-Items */}
          <div className={`sidebar-dropdown-container ${isMasterOpen ? 'show' : ''}`}>
            <NavLink 
              to="/siswa" 
              className={({ isActive }) => `sidebar-sub-item ${isActive ? 'active-siswa' : ''}`}
            >
              <svg className="sidebar-sub-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
                <path d="M6 6h10M6 10h10"/>
              </svg>
              <span>Data Siswa</span>
            </NavLink>
            <NavLink 
              to="/guru" 
              className={({ isActive }) => `sidebar-sub-item ${isActive ? 'active-guru' : ''}`}
            >
              <svg className="sidebar-sub-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <span>Data Guru</span>
            </NavLink>
            <NavLink 
              to="/industri" 
              className={({ isActive }) => `sidebar-sub-item ${isActive ? 'active-industri' : ''}`}
            >
              <svg className="sidebar-sub-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
                <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2m12-10h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4"/>
              </svg>
              <span>Data Industri</span>
            </NavLink>
          </div>

          {/* Penempatan */}
          <NavLink 
            to="/penempatan" 
            className={({ isActive }) => `sidebar-item ${isActive ? 'active-penempatan' : ''}`}
          >
            <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Penempatan</span>
          </NavLink>

          {/* Rekap Kehadiran */}
          <NavLink 
            to="/rekap" 
            className={({ isActive }) => `sidebar-item ${isActive ? 'active-rekap' : ''}`}
          >
            <svg className="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/>
            </svg>
            <span>Rekap Kehadiran</span>
          </NavLink>
        </nav>
      </div>

      <button onClick={handleLogout} className="sidebar-logout">
        <svg style={{ marginRight: '6px', width: '16px', height: '16px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
        </svg>
        <span>Logout</span>
      </button>
    </aside>
  );
}
