import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BULAN_OPTIONS = [
  { value: '1', label: 'Januari' },
  { value: '2', label: 'Februari' },
  { value: '3', label: 'Maret' },
  { value: '4', label: 'April' },
  { value: '5', label: 'Mei' },
  { value: '6', label: 'Juni' },
  { value: '7', label: 'Juli' },
  { value: '8', label: 'Agustus' },
  { value: '9', label: 'September' },
  { value: '10', label: 'Oktober' },
  { value: '11', label: 'November' },
  { value: '12', label: 'Desember' }
];

const TAHUN_OPTIONS = ['2024', '2025', '2026', '2027'];
const KELAS_OPTIONS = ['12 RPL 1', '12 RPL 2', '12 TKJ 1', '12 TKJ 2', '12 MM 1', '12 MM 2'];

export default function Rekap() {
  const currentDate = new Date();
  const currentMonth = String(currentDate.getMonth() + 1); // 1-12
  const currentYear = String(currentDate.getFullYear());

  const [rekap, setRekap] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Filters
  const [filterBulan, setFilterBulan] = useState(currentMonth);
  const [filterTahun, setFilterTahun] = useState(currentYear);
  const [filterKelas, setFilterKelas] = useState('');

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  const fetchRekap = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:8000/api/admin/rekap', {
        ...getHeaders(),
        params: {
          bulan: filterBulan || undefined,
          tahun: filterTahun || undefined,
          kelas: filterKelas || undefined,
        },
      });
      setRekap(res.data);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat rekapitulasi kehadiran siswa.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRekap();
  }, [filterBulan, filterTahun, filterKelas]);

  return (
    <div className="rekap-page">
      <h1 className="page-title">Rekap Kehadiran Siswa</h1>

      {/* Filters Section */}
      <div className="siswa-header-panel">
        <div className="filter-bar">
          <div className="filter-item">
            <select 
              className="filter-select"
              value={filterBulan}
              onChange={(e) => setFilterBulan(e.target.value)}
            >
              <option value="">Semua Bulan</option>
              {BULAN_OPTIONS.map(b => (
                <option key={b.value} value={b.value}>{b.label}</option>
              ))}
            </select>
          </div>
          <div className="filter-item">
            <select 
              className="filter-select"
              value={filterTahun}
              onChange={(e) => setFilterTahun(e.target.value)}
            >
              {TAHUN_OPTIONS.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          <div className="filter-item">
            <select 
              className="filter-select"
              value={filterKelas}
              onChange={(e) => setFilterKelas(e.target.value)}
            >
              <option value="">Semua Kelas</option>
              {KELAS_OPTIONS.map(k => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
        </div>

        <button className="btn-add-siswa" onClick={fetchRekap} disabled={loading}>
          Refresh Rekap
        </button>
      </div>

      {error && <div className="error-banner" style={{ margin: '1rem 0' }}>{error}</div>}

      {/* Table Section */}
      <div className="double-bezel-outer" style={{ marginTop: '0.5rem' }}>
        <div className="double-bezel-inner table-container" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-state">Memuat data rekapitulasi kehadiran...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>No</th>
                  <th>Nama Siswa</th>
                  <th>NISN</th>
                  <th>Kelas</th>
                  <th style={{ textAlign: 'center', width: '160px' }}>Total Hadir</th>
                  <th style={{ textAlign: 'center', width: '160px' }}>Total Pending</th>
                  <th style={{ textAlign: 'center', width: '160px' }}>Total Ditolak</th>
                </tr>
              </thead>
              <tbody>
                {rekap.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty-state">Tidak ada data rekapitulasi kehadiran ditemukan.</td>
                  </tr>
                ) : (
                  rekap.map((r, idx) => (
                    <tr key={r.id}>
                      <td>{idx + 1}</td>
                      <td className="font-name">{r.nama}</td>
                      <td className="font-mono">{r.nisn}</td>
                      <td>
                        <span className="badge-jurusan">{r.kelas}</span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="stamp-badge stamp-approved">
                          {r.total_hadir} Hadir
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="stamp-badge stamp-pending">
                          {r.total_pending} Pending
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="stamp-badge stamp-rejected">
                          {r.total_rejected} Ditolak
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
