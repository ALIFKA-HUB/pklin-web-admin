import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-logo">PKL<span>in</span></div>
        <nav className="sidebar-menu">
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            Dashboard
          </NavLink>
          <NavLink 
            to="/siswa" 
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            Data Siswa
          </NavLink>
          <NavLink 
            to="/guru" 
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            Data Guru
          </NavLink>
          <NavLink 
            to="/industri" 
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            Data Industri
          </NavLink>
          <NavLink 
            to="/penempatan" 
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            Penempatan
          </NavLink>
          <NavLink 
            to="/rekap" 
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            Rekap Kehadiran
          </NavLink>
        </nav>
      </div>
      <button onClick={handleLogout} className="sidebar-logout">
        Logout
      </button>
    </aside>
  );
}
