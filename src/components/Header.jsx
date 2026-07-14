import React from 'react';
import { useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  
  // Parse user info from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const namaAdmin = user.nama || 'Administrator PKL';

  const getPageTitle = (path) => {
    switch (path) {
      case '/':
        return 'Dashboard Overview';
      case '/siswa':
        return 'Kelola Data Siswa';
      case '/guru':
        return 'Kelola Data Guru';
      case '/industri':
        return 'Kelola Data Industri';
      case '/rekap':
        return 'Rekap Kehadiran';
      default:
        return 'PKLin Admin Panel';
    }
  };

  return (
    <header className="header">
      <div className="header-title">{getPageTitle(location.pathname)}</div>
      <div className="header-user">
        <span className="header-username">{namaAdmin}</span>
        <div className="header-avatar">
          {namaAdmin.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
