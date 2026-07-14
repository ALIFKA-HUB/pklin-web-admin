import React from 'react';

export default function Penempatan() {
  return (
    <div className="penempatan-page">
      <h1 className="page-title">Penempatan Siswa</h1>
      <div className="card">
        <h2 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: 700 }}>
          Plot Penempatan Siswa
        </h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.9rem' }}>
          Halaman ini digunakan untuk memetakan penempatan siswa ke mitra industri serta menunjuk guru pembimbingnya.
        </p>
      </div>
    </div>
  );
}
