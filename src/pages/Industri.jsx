import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Industri() {
  // Data list states
  const [industri, setIndustri] = useState([]);
  const [filteredIndustri, setFilteredIndustri] = useState([]);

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
  const [selectedIndustri, setSelectedIndustri] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    nama: '',
    alamat: '',
    latitude: '',
    longitude: '',
    radius: '50',
  });

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  // Fetch Industri data
  const fetchIndustri = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:8000/api/admin/industri', getHeaders());
      setIndustri(response.data);
      setFilteredIndustri(response.data);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat data mitra industri.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIndustri();
  }, []);

  // Handle client-side search
  useEffect(() => {
    const query = search.toLowerCase().trim();
    if (!query) {
      setFilteredIndustri(industri);
    } else {
      const filtered = industri.filter(
        ind => ind.nama.toLowerCase().includes(query) || (ind.alamat && ind.alamat.toLowerCase().includes(query))
      );
      setFilteredIndustri(filtered);
    }
  }, [search, industri]);

  // Handle open Add Modal
  const openAddModal = () => {
    setFormData({
      nama: '',
      alamat: '',
      latitude: '',
      longitude: '',
      radius: '50',
    });
    setFieldErrors({});
    setError('');
    setShowAddModal(true);
  };

  // Handle open Edit Modal
  const openEditModal = async (ind) => {
    setError('');
    setFieldErrors({});
    setSelectedIndustri(ind);
    setSubmitLoading(true);
    try {
      const res = await axios.get(`http://localhost:8000/api/admin/industri/${ind.id}`, getHeaders());
      const details = res.data;
      
      setFormData({
        nama: details.nama,
        alamat: details.alamat || '',
        latitude: details.latitude !== null ? String(details.latitude) : '',
        longitude: details.longitude !== null ? String(details.longitude) : '',
        radius: details.radius !== null ? String(details.radius) : '50',
      });
      setShowEditModal(true);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat detail data mitra industri.');
    } finally {
      setSubmitLoading(false);
    }
  };

  // Handle open Delete Modal
  const openDeleteModal = (ind) => {
    setSelectedIndustri(ind);
    setShowDeleteModal(true);
  };

  // Submit Add Industri
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError('');
    setFieldErrors({});

    const payload = {
      nama: formData.nama,
      alamat: formData.alamat || null,
      latitude: formData.latitude ? parseFloat(formData.latitude) : null,
      longitude: formData.longitude ? parseFloat(formData.longitude) : null,
      radius: formData.radius ? parseInt(formData.radius, 10) : 50,
    };

    try {
      await axios.post('http://localhost:8000/api/admin/industri', payload, getHeaders());
      setShowAddModal(false);
      fetchIndustri();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 422) {
        setFieldErrors(err.response.data.errors || {});
      } else {
        setError('Gagal menambahkan industri baru. Periksa kembali jaringan server.');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  // Submit Edit Industri
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError('');
    setFieldErrors({});

    const payload = {
      nama: formData.nama,
      alamat: formData.alamat || null,
      latitude: formData.latitude ? parseFloat(formData.latitude) : null,
      longitude: formData.longitude ? parseFloat(formData.longitude) : null,
      radius: formData.radius ? parseInt(formData.radius, 10) : 50,
    };

    try {
      await axios.put(`http://localhost:8000/api/admin/industri/${selectedIndustri.id}`, payload, getHeaders());
      setShowEditModal(false);
      fetchIndustri();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 422) {
        setFieldErrors(err.response.data.errors || {});
      } else {
        setError('Gagal memperbarui data industri.');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  // Submit Delete Industri
  const handleDeleteSubmit = async () => {
    setSubmitLoading(true);
    setError('');
    try {
      await axios.delete(`http://localhost:8000/api/admin/industri/${selectedIndustri.id}`, getHeaders());
      setShowDeleteModal(false);
      fetchIndustri();
    } catch (err) {
      console.error(err);
      setError('Gagal menghapus data industri.');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="industri-page">
      <h1 className="page-title">Kelola Data Industri</h1>

      {/* Search & Actions Panel */}
      <div className="siswa-header-panel">
        <div className="filter-bar">
          <div className="filter-item search-box" style={{ maxWidth: '350px' }}>
            <input 
              type="text" 
              className="filter-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau alamat..."
            />
          </div>
        </div>
        
        <button className="btn-add-siswa" onClick={openAddModal}>
          + Tambah Industri
        </button>
      </div>

      {error && <div className="error-banner" style={{ margin: '1rem 0' }}>{error}</div>}

      {/* Table Section */}
      <div className="double-bezel-outer" style={{ marginTop: '1rem' }}>
        <div className="double-bezel-inner table-container" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-state">Memuat data mitra industri...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>No</th>
                  <th style={{ width: '220px' }}>Nama Industri</th>
                  <th style={{ width: '320px' }}>Alamat</th>
                  <th style={{ width: '180px' }}>Koordinat (Lat, Lon)</th>
                  <th style={{ width: '90px', textAlign: 'center' }}>Radius</th>
                  <th style={{ width: '110px', textAlign: 'center' }}>Jumlah Siswa</th>
                  <th style={{ width: '130px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredIndustri.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty-state">Tidak ada data mitra industri ditemukan.</td>
                  </tr>
                ) : (
                  filteredIndustri.map((ind, idx) => (
                    <tr key={ind.id}>
                      <td>{idx + 1}</td>
                      <td className="font-name">
                        <div className="text-ellipsis-2" title={ind.nama}>
                          {ind.nama}
                        </div>
                      </td>
                      <td>
                        {ind.alamat ? (
                          <div className="text-ellipsis-address" title={ind.alamat}>
                            {ind.alamat}
                          </div>
                        ) : (
                          <span className="unassigned">- Tidak ada alamat -</span>
                        )}
                      </td>
                      <td className="font-mono" style={{ fontSize: '0.8rem' }}>
                        {ind.latitude}, {ind.longitude}
                      </td>
                      <td style={{ textAlign: 'center' }}>{ind.radius} m</td>
                      <td style={{ textAlign: 'center' }}>
                        <span className="badge-jurusan" style={{ backgroundColor: '#FFF7ED', color: '#C2410C' }}>
                          {ind.jumlah_siswa} Siswa
                        </span>
                      </td>
                      <td className="action-buttons">
                        <button className="btn-edit" onClick={() => openEditModal(ind)}>Edit</button>
                        <button className="btn-delete" onClick={() => openDeleteModal(ind)}>Hapus</button>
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
              <h3>Tambah Mitra Industri</h3>
              <button className="btn-close" onClick={() => setShowAddModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Nama Industri / Perusahaan</label>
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
                  <label className="form-label">Alamat Kantor / Lokasi</label>
                  <textarea 
                    className="form-input"
                    rows="3"
                    style={{ resize: 'vertical', fontFamily: 'inherit' }}
                    value={formData.alamat}
                    onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Latitude</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: -6.2088"
                      className={`form-input ${fieldErrors.latitude ? 'input-error' : ''}`}
                      value={formData.latitude}
                      onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                      required
                    />
                    {fieldErrors.latitude && <span className="field-error-text">{fieldErrors.latitude[0]}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Longitude</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: 106.8456"
                      className={`form-input ${fieldErrors.longitude ? 'input-error' : ''}`}
                      value={formData.longitude}
                      onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                      required
                    />
                    {fieldErrors.longitude && <span className="field-error-text">{fieldErrors.longitude[0]}</span>}
                  </div>
                </div>
                <span className="field-help-text" style={{ marginBottom: '1.25rem' }}>
                  💡 <em>Petunjuk: Buka Google Maps → Klik kanan lokasi absensi → Salin nilai koordinat (Latitude & Longitude).</em>
                </span>

                <div className="form-group" style={{ marginTop: '0.75rem' }}>
                  <label className="form-label">Radius Absensi Aman (Meter)</label>
                  <input 
                    type="number" 
                    min="5"
                    className={`form-input ${fieldErrors.radius ? 'input-error' : ''}`}
                    value={formData.radius}
                    onChange={(e) => setFormData({...formData, radius: e.target.value})}
                    required
                  />
                  {fieldErrors.radius && <span className="field-error-text">{fieldErrors.radius[0]}</span>}
                  <span className="field-help-text">Radius default adalah 50 meter dari titik koordinat pusat di atas.</span>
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
              <h3>Edit Mitra Industri</h3>
              <button className="btn-close" onClick={() => setShowEditModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Nama Industri / Perusahaan</label>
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
                  <label className="form-label">Alamat Kantor / Lokasi</label>
                  <textarea 
                    className="form-input"
                    rows="3"
                    style={{ resize: 'vertical', fontFamily: 'inherit' }}
                    value={formData.alamat}
                    onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Latitude</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: -6.2088"
                      className={`form-input ${fieldErrors.latitude ? 'input-error' : ''}`}
                      value={formData.latitude}
                      onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                      required
                    />
                    {fieldErrors.latitude && <span className="field-error-text">{fieldErrors.latitude[0]}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Longitude</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: 106.8456"
                      className={`form-input ${fieldErrors.longitude ? 'input-error' : ''}`}
                      value={formData.longitude}
                      onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                      required
                    />
                    {fieldErrors.longitude && <span className="field-error-text">{fieldErrors.longitude[0]}</span>}
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '0.75rem' }}>
                  <label className="form-label">Radius Absensi Aman (Meter)</label>
                  <input 
                    type="number" 
                    min="5"
                    className={`form-input ${fieldErrors.radius ? 'input-error' : ''}`}
                    value={formData.radius}
                    onChange={(e) => setFormData({...formData, radius: e.target.value})}
                    required
                  />
                  {fieldErrors.radius && <span className="field-error-text">{fieldErrors.radius[0]}</span>}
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
              <h3>Konfirmasi Hapus Industri</h3>
              <button className="btn-close" onClick={() => setShowDeleteModal(false)}>&times;</button>
            </div>
            <div className="modal-body" style={{ padding: '1.5rem 2rem' }}>
              <p>Apakah Anda yakin ingin menghapus mitra industri bernama <strong>{selectedIndustri?.nama}</strong>?</p>
              <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                Peringatan: Tindakan ini permanen. Semua siswa yang ditempatkan di industri ini akan di-set menjadi "Belum Ditempatkan" di database.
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
