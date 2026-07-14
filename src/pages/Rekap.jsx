import React from 'react';

export default function Rekap() {
  return (
    <div className="rekap-page">
      <h1 className="page-title">Rekap Kehadiran</h1>
      <div className="card">
        <h2 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: 700 }}>
          Rekapitulasi Kehadiran Siswa
        </h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.9rem' }}>
          Halaman ini digunakan untuk memantau rekap absensi kehadiran bulanan siswa lengkap dengan status persetujuan jurnal harian.
        </p>
      </div>
    </div>
  );
}
