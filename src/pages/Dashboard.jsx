import React from 'react';

export default function Dashboard() {
  return (
    <div className="card">
      <h2 style={{ marginBottom: '1rem' }}>Selamat Datang di Portal Admin PKLin</h2>
      <p style={{ color: 'var(--text-secondary)' }}>
        Gunakan menu di sebelah kiri untuk mengelola data siswa, guru, industri, serta melihat rekapitulasi kehadiran jurnal absensi siswa.
      </p>
    </div>
  );
}
