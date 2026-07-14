import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_siswa: 0,
    total_hadir_hari_ini: 0,
    total_jurnal_pending: 0,
    total_jurnal_ditolak: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:8000/api/admin/dashboard', getHeaders());
      setStats(res.data);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat data statistik dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="dashboard-page">
      <h1 className="page-title">Dashboard Overview</h1>

      {error && <div className="error-banner" style={{ marginBottom: '1.5rem' }}>{error}</div>}

      {/* Grid Stat Cards */}
      <div className="dashboard-grid">
        {/* Card 1: Total Siswa */}
        <div className="stat-card card">
          <div className="stat-left">
            <span className="stat-label">Siswa Aktif PKL</span>
            <span className="stat-value">{loading ? '...' : stats.total_siswa}</span>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
        </div>

        {/* Card 2: Total Hadir */}
        <div className="stat-card card">
          <div className="stat-left">
            <span className="stat-label">Hadir Hari Ini</span>
            <span className="stat-value">{loading ? '...' : stats.total_hadir_hari_ini}</span>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#ECFDF5', color: '#059669' }}>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <path d="m22 4-10 10.01-3-3"/>
            </svg>
          </div>
        </div>

        {/* Card 3: Jurnal Pending */}
        <div className="stat-card card">
          <div className="stat-left">
            <span className="stat-label">Jurnal Pending</span>
            <span className="stat-value">{loading ? '...' : stats.total_jurnal_pending}</span>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#FFFBEB', color: '#D97706' }}>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2"/>
            </svg>
          </div>
        </div>

        {/* Card 4: Jurnal Ditolak */}
        <div className="stat-card card">
          <div className="stat-left">
            <span className="stat-label">Jurnal Ditolak</span>
            <span className="stat-value">{loading ? '...' : stats.total_jurnal_ditolak}</span>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#FEF2F2', color: '#DC2626' }}>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="m15 9-6 6M9 9l6 6"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Welcome Message Card */}
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h2 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: 700 }}>
          Sistem Informasi PKLin
        </h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.9rem' }}>
          Selamat datang di halaman panel administrator PKLin. Melalui portal ini, Anda dapat memantau secara berkala absensi kedatangan dan pulang siswa magang, memverifikasi jurnal laporan harian absensi, mengelola basis data siswa, guru pembimbing, serta detail radius absensi mitra industri secara efisien dan terpadu.
        </p>
      </div>
    </div>
  );
}
