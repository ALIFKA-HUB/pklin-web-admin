import React from 'react';

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <h1 className="page-title">Dashboard Overview</h1>
      <div className="card">
        <h2 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: 700 }}>
          Selamat Datang di Portal Admin PKLin
        </h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.9rem' }}>
          Gunakan menu di sebelah kiri untuk mengelola data siswa, guru, industri, serta melihat rekapitulasi kehadiran jurnal absensi siswa.
        </p>
      </div>
    </div>
  );
}
