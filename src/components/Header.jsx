import React from 'react';

export default function Header() {
  // Parse user info from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const namaAdmin = user.nama || 'Administrator PKL';

  return (
    <header className="header">
      <div className="header-search-container">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.3-4.3"/>
        </svg>
        <input type="text" placeholder="Search..." disabled className="header-search-input" />
        <div className="search-shortcut">
          <span>⌘</span>
          <span>K</span>
        </div>
      </div>
      
      <div className="header-user">
        <div className="header-avatar">
          {namaAdmin.charAt(0).toUpperCase()}
        </div>
        <div className="header-user-info">
          <span className="header-username">{namaAdmin}</span>
          <span className="header-user-role">Administrator PKL</span>
        </div>
        <svg className="header-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </div>
    </header>
  );
}
