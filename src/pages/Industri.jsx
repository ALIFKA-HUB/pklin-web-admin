import React from 'react';

export default function Industri() {
  return (
    <div className="industri-page">
      <h1 className="page-title">Kelola Data Industri</h1>
      <div className="card">
        <h2 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: 700 }}>
          Manajemen Data Industri
        </h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.9rem' }}>
          Halaman ini digunakan untuk mengelola data mitra industri (CRUD industri, koordinat lat/lon, dan radius absensi).
        </p>
      </div>
    </div>
  );
}
