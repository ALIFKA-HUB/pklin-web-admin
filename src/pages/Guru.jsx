import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Guru() {
  // Data list states
  const [guru, setGuru] = useState([]);
  const [filteredGuru, setFilteredGuru] = useState([]);

  // Search state
  const [search, setSearch] = useState('');

  // Loading & Error states
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedGuru, setSelectedGuru] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    nama: '',
    nip: '',
    tanggal_lahir: '',
    no_whatsapp: '',
  });

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  // Fetch Guru data
  const fetchGuru = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:8000/api/admin/guru', getHeaders());
      setGuru(response.data);
      setFilteredGuru(response.data);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat data guru pembimbing.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuru();
  }, []);

  // Handle client-side search
  useEffect(() => {
    const query = search.toLowerCase().trim();
    if (!query) {
      setFilteredGuru(guru);
    } else {
      const filtered = guru.filter(
        g => g.nama.toLowerCase().includes(query) || g.nip.toLowerCase().includes(query)
      );
      setFilteredGuru(filtered);
    }
  }, [search, guru]);

  // Handle open Add Modal
  const openAddModal = () => {
    setFormData({
      nama: '',
      nip: '',
      tanggal_lahir: '',
      no_whatsapp: '',
    });
    setFieldErrors({});
    setError('');
    setShowAddModal(true);
  };

  // Handle open Edit Modal
  const openEditModal = async (g) => {
    setError('');
    setFieldErrors({});
    setSelectedGuru(g);
    setSubmitLoading(true);
    try {
      // Get detailed teacher profile for editing (e.g. to get birthdate)
      const res = await axios.get(`http://localhost:8000/api/admin/guru/${g.id}`, getHeaders());
      const details = res.data;
      
      setFormData({
        nama: details.nama,
        nip: details.nomor_induk || details.nip || '',
        tanggal_lahir: details.tanggal_lahir ? details.tanggal_lahir.split('T')[0] : '',
        no_whatsapp: details.no_whatsapp || '',
      });
      setShowEditModal(true);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat detail data guru pembimbing.');
    } finally {
      setSubmitLoading(false);
    }
  };

  // Handle open Delete Modal
  const openDeleteModal = (g) => {
    setSelectedGuru(g);
    setShowDeleteModal(true);
  };

  // Submit Add Guru
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError('');
    setFieldErrors({});

    const payload = {
      nama: formData.nama,
      nip: formData.nip,
      tanggal_lahir: formData.tanggal_lahir,
      no_whatsapp: formData.no_whatsapp || null,
    };

    try {
      await axios.post('http://localhost:8000/api/admin/guru', payload, getHeaders());
      setShowAddModal(false);
      fetchGuru();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 422) {
        setFieldErrors(err.response.data.errors || {});
      } else {
        setError('Gagal menambahkan guru baru. Periksa kembali jaringan server.');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  // Submit Edit Guru
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError('');
    setFieldErrors({});

    const payload = {
      nama: formData.nama,
      tanggal_lahir: formData.tanggal_lahir,
      no_whatsapp: formData.no_whatsapp || null,
    };

    try {
      await axios.put(`http://localhost:8000/api/admin/guru/${selectedGuru.id}`, payload, getHeaders());
      setShowEditModal(false);
      fetchGuru();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 422) {
        setFieldErrors(err.response.data.errors || {});
      } else {
        setError('Gagal memperbarui data guru.');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  // Submit Delete Guru
  const handleDeleteSubmit = async () => {
    setSubmitLoading(true);
    setError('');
    try {
      await axios.delete(`http://localhost:8000/api/admin/guru/${selectedGuru.id}`, getHeaders());
      setShowDeleteModal(false);
      fetchGuru();
    } catch (err) {
      console.error(err);
      setError('Gagal menghapus data guru.');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="guru-page">
      <h1 className="page-title">Kelola Data Guru</h1>
      {/* Search & Actions Panel */}
      <div className="siswa-header-panel">
        <div className="filter-bar">
          <div className="filter-item search-box" style={{ maxWidth: '350px' }}>
            <input 
              type="text" 
              className="filter-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau NIP..."
            />
          </div>
        </div>
        
        <button className="btn-add-siswa" onClick={openAddModal}>
          + Tambah Guru
        </button>
      </div>

      {error && <div className="error-banner" style={{ margin: '1rem 0' }}>{error}</div>}

      {/* Table Section */}
      <div className="double-bezel-outer" style={{ marginTop: '1rem' }}>
        <div className="double-bezel-inner table-container" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-state">Memuat data guru pembimbing...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>No</th>
                  <th>Nama Guru</th>
                  <th style={{ width: '150px' }}>NIP</th>
                  <th>Nomor WhatsApp</th>
                  <th style={{ textAlign: 'center' }}>Jumlah Bimbingan</th>
                  <th style={{ width: '150px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredGuru.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-state">Tidak ada data guru pembimbing ditemukan.</td>
                  </tr>
                ) : (
                  filteredGuru.map((g, idx) => (
                    <tr key={g.id}>
                      <td>{idx + 1}</td>
                      <td className="font-name">{g.nama}</td>
                      <td className="font-mono">{g.nip}</td>
                      <td className="font-mono">{g.no_whatsapp || <span className="unassigned">-</span>}</td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="badge-jurusan" style={{ backgroundColor: '#ECFDF5', color: '#047857' }}>
                          {g.jumlah_siswa} Siswa
                        </span>
                      </td>
                      <td className="action-buttons">
                        <button className="btn-edit" onClick={() => openEditModal(g)}>Edit</button>
                        <button className="btn-delete" onClick={() => openDeleteModal(g)}>Hapus</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Tambah Guru Pembimbing</h3>
              <button className="btn-close" onClick={() => setShowAddModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Nama Lengkap</label>
                  <input 
                    type="text" 
                    className={`form-input ${fieldErrors.nama ? 'input-error' : ''}`}
                    value={formData.nama}
                    onChange={(e) => setFormData({...formData, nama: e.target.value})}
                    required
                  />
                  {fieldErrors.nama && <span className="field-error-text">{fieldErrors.nama[0]}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">NIP (10 Digit)</label>
                  <input 
                    type="text" 
                    maxLength="10"
                    className={`form-input ${fieldErrors.nip ? 'input-error' : ''}`}
                    value={formData.nip}
                    onChange={(e) => setFormData({...formData, nip: e.target.value.replace(/\D/g, '')})}
                    required
                  />
                  {fieldErrors.nip && <span className="field-error-text">{fieldErrors.nip[0]}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Tanggal Lahir</label>
                  <input 
                    type="date" 
                    className={`form-input ${fieldErrors.tanggal_lahir ? 'input-error' : ''}`}
                    value={formData.tanggal_lahir}
                    onChange={(e) => setFormData({...formData, tanggal_lahir: e.target.value})}
                    required
                  />
                  {fieldErrors.tanggal_lahir && <span className="field-error-text">{fieldErrors.tanggal_lahir[0]}</span>}
                  <span className="field-help-text">Password default akan di-generate otomatis dari: DDMMYY + 3 digit terakhir NIP</span>
                </div>

                <div className="form-group">
                  <label className="form-label">Nomor WhatsApp</label>
                  <input 
                    type="text" 
                    className={`form-input ${fieldErrors.no_whatsapp ? 'input-error' : ''}`}
                    value={formData.no_whatsapp}
                    onChange={(e) => setFormData({...formData, no_whatsapp: e.target.value})}
                    placeholder="Contoh: 628123456789"
                  />
                  {fieldErrors.no_whatsapp && <span className="field-error-text">{fieldErrors.no_whatsapp[0]}</span>}
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>Batal</button>
                <button type="submit" className="btn-primary" disabled={submitLoading}>
                  {submitLoading ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Edit Data Guru</h3>
              <button className="btn-close" onClick={() => setShowEditModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Nama Lengkap</label>
                  <input 
                    type="text" 
                    className={`form-input ${fieldErrors.nama ? 'input-error' : ''}`}
                    value={formData.nama}
                    onChange={(e) => setFormData({...formData, nama: e.target.value})}
                    required
                  />
                  {fieldErrors.nama && <span className="field-error-text">{fieldErrors.nama[0]}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">NIP (Read-Only)</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={formData.nip}
                    disabled
                    style={{ backgroundColor: '#F1F5F9', cursor: 'not-allowed' }}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Tanggal Lahir</label>
                  <input 
                    type="date" 
                    className={`form-input ${fieldErrors.tanggal_lahir ? 'input-error' : ''}`}
                    value={formData.tanggal_lahir}
                    onChange={(e) => setFormData({...formData, tanggal_lahir: e.target.value})}
                    required
                  />
                  {fieldErrors.tanggal_lahir && <span className="field-error-text">{fieldErrors.tanggal_lahir[0]}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Nomor WhatsApp</label>
                  <input 
                    type="text" 
                    className={`form-input ${fieldErrors.no_whatsapp ? 'input-error' : ''}`}
                    value={formData.no_whatsapp}
                    onChange={(e) => setFormData({...formData, no_whatsapp: e.target.value})}
                    placeholder="Contoh: 628123456789"
                  />
                  {fieldErrors.no_whatsapp && <span className="field-error-text">{fieldErrors.no_whatsapp[0]}</span>}
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowEditModal(false)}>Batal</button>
                <button type="submit" className="btn-primary" disabled={submitLoading}>
                  {submitLoading ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ maxWidth: '450px' }}>
            <div className="modal-header">
              <h3>Konfirmasi Hapus Guru</h3>
              <button className="btn-close" onClick={() => setShowDeleteModal(false)}>&times;</button>
            </div>
            <div className="modal-body" style={{ padding: '1.5rem 2rem' }}>
              <p>Apakah Anda yakin ingin menghapus guru pembimbing bernama <strong>{selectedGuru?.nama}</strong> (NIP: {selectedGuru?.nip})?</p>
              <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                Peringatan: Tindakan ini permanen. Semua siswa bimbingan dari guru ini akan di-set menjadi "Belum Ditunjuk".
              </p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-secondary" onClick={() => setShowDeleteModal(false)}>Batal</button>
              <button type="button" className="btn-danger" onClick={handleDeleteSubmit} disabled={submitLoading}>
                {submitLoading ? 'Menghapus...' : 'Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
