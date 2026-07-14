import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Rekap() {
  const [rekapList, setRekapList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState({}); // { [jurnalId]: boolean }
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(''); // '' (all), 'pending', 'approved', 'rejected'

  // Modal Detail Jurnal state
  const [selectedJurnal, setSelectedJurnal] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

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
      const res = await axios.get('http://localhost:8000/api/admin/rekap-kehadiran', {
        ...getHeaders(),
        params: {
          search: search || undefined,
          status: statusFilter || undefined,
        },
      });
      setRekapList(res.data);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat rekapitulasi kehadiran jurnal dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRekap();
  }, [search, statusFilter]);

  // Handle verify (approve/reject)
  const handleVerify = async (id, statusValue) => {
    setActionLoading(prev => ({ ...prev, [id]: true }));
    setError('');
    setSuccess('');
    try {
      await axios.put(`http://localhost:8000/api/admin/rekap-kehadiran/${id}/verifikasi`, {
        status: statusValue,
      }, getHeaders());
      
      setSuccess(`Jurnal absensi berhasil ${statusValue === 'approved' ? 'disetujui' : 'ditolak'}!`);
      
      // Update local state to show approved/rejected instantly
      setRekapList(prev => prev.map(item => {
        if (item.id === id) {
          return { ...item, status_validasi: statusValue };
        }
        return item;
      }));

      if (selectedJurnal && selectedJurnal.id === id) {
        setSelectedJurnal(prev => ({ ...prev, status_validasi: statusValue }));
      }
    } catch (err) {
      console.error(err);
      setError('Gagal memverifikasi jurnal absensi.');
    } finally {
      setActionLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  // Open Detail Modal
  const openDetail = (jurnal) => {
    setSelectedJurnal(jurnal);
    setShowDetailModal(true);
  };

  return (
    <div className="rekap-page">
      <h1 className="page-title">Rekap Kehadiran & Jurnal</h1>

      {/* Filter & Actions Bar */}
      <div className="siswa-header-panel">
        <div className="filter-bar">
          <div className="filter-item search-box" style={{ maxWidth: '350px' }}>
            <input 
              type="text" 
              className="filter-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama siswa..."
            />
          </div>
          <div className="filter-item">
            <select 
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Semua Status</option>
              <option value="pending">🟡 Pending (Menunggu)</option>
              <option value="approved">🟢 Disetujui</option>
              <option value="rejected">🔴 Ditolak</option>
            </select>
          </div>
        </div>

        <button className="btn-add-siswa" onClick={fetchRekap}>
          Refresh Jurnal
        </button>
      </div>

      {error && <div className="error-banner" style={{ margin: '1rem 0' }}>{error}</div>}
      {success && (
        <div className="error-banner" style={{ margin: '1rem 0', backgroundColor: '#ECFDF5', borderColor: '#A7F3D0', color: '#047857' }}>
          {success}
        </div>
      )}

      {/* Table Section */}
      <div className="double-bezel-outer" style={{ marginTop: '0.5rem' }}>
        <div className="double-bezel-inner table-container" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-state">Memuat riwayat kehadiran & jurnal...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>No</th>
                  <th>Nama Siswa</th>
                  <th style={{ width: '120px' }}>Kelas</th>
                  <th style={{ width: '130px' }}>Tanggal</th>
                  <th style={{ width: '100px', textAlign: 'center' }}>Jam Masuk</th>
                  <th style={{ width: '100px', textAlign: 'center' }}>Jam Pulang</th>
                  <th>Jurnal Harian</th>
                  <th style={{ width: '130px', textAlign: 'center' }}>Status</th>
                  <th style={{ width: '220px', textAlign: 'center' }}>Verifikasi / Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rekapList.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="empty-state">Tidak ada rekap absensi ditemukan.</td>
                  </tr>
                ) : (
                  rekapList.map((r, idx) => (
                    <tr key={r.id}>
                      <td>{idx + 1}</td>
                      <td className="font-name">{r.nama_siswa}</td>
                      <td>
                        <span className="badge-jurusan">{r.kelas}</span>
                      </td>
                      <td className="font-mono">{r.tanggal}</td>
                      <td className="font-mono" style={{ textAlign: 'center' }}>{r.jam_masuk}</td>
                      <td className="font-mono" style={{ textAlign: 'center' }}>{r.jam_pulang}</td>
                      <td>
                        <div className="text-ellipsis-2" style={{ maxHeight: '40px' }} title={r.jurnal_harian}>
                          {r.jurnal_harian}
                        </div>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        {r.status_validasi === 'approved' && (
                          <span className="badge-jurusan" style={{ backgroundColor: '#ECFDF5', color: '#047857', border: '1px solid #A7F3D0' }}>
                            Disetujui
                          </span>
                        )}
                        {r.status_validasi === 'pending' && (
                          <span className="badge-jurusan" style={{ backgroundColor: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' }}>
                            Pending
                          </span>
                        )}
                        {r.status_validasi === 'rejected' && (
                          <span className="badge-jurusan" style={{ backgroundColor: '#FEF2F2', color: '#DC2626', border: '1px solid #FCA5A5' }}>
                            Ditolak
                          </span>
                        )}
                      </td>
                      <td className="action-buttons">
                        <button className="btn-edit" onClick={() => openDetail(r)}>Detail</button>
                        
                        <button 
                          className="btn-edit" 
                          style={{ borderColor: '#059669', color: '#059669', backgroundColor: r.status_validasi === 'approved' ? '#ECFDF5' : '#FFFFFF' }}
                          disabled={actionLoading[r.id] || r.status_validasi === 'approved'}
                          onClick={() => handleVerify(r.id, 'approved')}
                        >
                          Setuju
                        </button>
                        <button 
                          className="btn-delete" 
                          style={{ borderColor: '#DC2626', color: '#DC2626', backgroundColor: r.status_validasi === 'rejected' ? '#FEF2F2' : '#FFFFFF' }}
                          disabled={actionLoading[r.id] || r.status_validasi === 'rejected'}
                          onClick={() => handleVerify(r.id, 'rejected')}
                        >
                          Tolak
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Detail Jurnal Modal */}
      {showDetailModal && selectedJurnal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Detail Jurnal & Presensi</h3>
              <button className="btn-close" onClick={() => setShowDetailModal(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '0.85rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                <span style={{ fontWeight: 600, color: '#64748B' }}>Nama Siswa:</span>
                <span style={{ fontWeight: 700, color: '#0F172A' }}>{selectedJurnal.nama_siswa}</span>

                <span style={{ fontWeight: 600, color: '#64748B' }}>Kelas / Jurusan:</span>
                <span>{selectedJurnal.kelas}</span>

                <span style={{ fontWeight: 600, color: '#64748B' }}>Tanggal:</span>
                <span className="font-mono">{selectedJurnal.tanggal}</span>

                <span style={{ fontWeight: 600, color: '#64748B' }}>Jam Masuk:</span>
                <span className="font-mono">{selectedJurnal.jam_masuk}</span>

                <span style={{ fontWeight: 600, color: '#64748B' }}>Jam Pulang:</span>
                <span className="font-mono">{selectedJurnal.jam_pulang}</span>

                <span style={{ fontWeight: 600, color: '#64748B' }}>Status:</span>
                <div>
                  {selectedJurnal.status_validasi === 'approved' && <span className="badge-jurusan" style={{ backgroundColor: '#ECFDF5', color: '#047857' }}>Disetujui</span>}
                  {selectedJurnal.status_validasi === 'pending' && <span className="badge-jurusan" style={{ backgroundColor: '#FFFBEB', color: '#D97706' }}>Pending</span>}
                  {selectedJurnal.status_validasi === 'rejected' && <span className="badge-jurusan" style={{ backgroundColor: '#FEF2F2', color: '#DC2626' }}>Ditolak</span>}
                </div>
              </div>

              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
                <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>Laporan Jurnal Harian</label>
                <div style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', padding: '1rem', borderRadius: '8px', minHeight: '100px', fontSize: '0.875rem', lineHeight: 1.6, color: '#334155', whiteSpace: 'pre-wrap' }}>
                  {selectedJurnal.jurnal_harian}
                </div>
              </div>
            </div>
            <div className="modal-footer" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="action-buttons" style={{ gap: '0.5rem' }}>
                <button 
                  className="btn-primary" 
                  style={{ backgroundColor: '#059669', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                  disabled={selectedJurnal.status_validasi === 'approved'}
                  onClick={() => handleVerify(selectedJurnal.id, 'approved')}
                >
                  Setujui
                </button>
                <button 
                  className="btn-danger" 
                  style={{ backgroundColor: '#DC2626', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                  disabled={selectedJurnal.status_validasi === 'rejected'}
                  onClick={() => handleVerify(selectedJurnal.id, 'rejected')}
                >
                  Tolak
                </button>
              </div>
              <button type="button" className="btn-secondary" style={{ padding: '0.5rem 1rem' }} onClick={() => setShowDetailModal(false)}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
