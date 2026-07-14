import React, { useState, useEffect } from 'react';
import axios from 'axios';

const KELAS_OPTIONS = ['12 RPL 1', '12 RPL 2', '12 TKJ 1', '12 TKJ 2', '12 MM 1', '12 MM 2'];
const JURUSAN_OPTIONS = ['RPL', 'TKJ', 'MM'];

export default function Siswa() {
  // Data list states
  const [siswa, setSiswa] = useState([]);
  const [industriList, setIndustriList] = useState([]);
  const [guruList, setGuruList] = useState([]);

  // Pagination & Filter states
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [search, setSearch] = useState('');
  const [filterKelas, setFilterKelas] = useState('');
  const [filterJurusan, setFilterJurusan] = useState('');

  // Loading & Error states
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSiswa, setSelectedSiswa] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    nama: '',
    nisn: '',
    tanggal_lahir: '',
    kelas: KELAS_OPTIONS[0],
    jurusan: JURUSAN_OPTIONS[0],
    id_industri: '',
    id_guru_pembimbing: '',
  });

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  // Fetch Siswa data with filter and search
  const fetchSiswa = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:8000/api/admin/siswa', {
        ...getHeaders(),
        params: {
          page,
          per_page: perPage,
          search: search || undefined,
          kelas: filterKelas || undefined,
          jurusan: filterJurusan || undefined,
        },
      });
      setSiswa(response.data.data);
      setTotal(response.data.total);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat data siswa dari server.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch dropdown helper lists (Industri & Guru)
  const fetchHelpers = async () => {
    try {
      const token = localStorage.getItem('token');
      const [resInd, resGuru] = await Promise.all([
        axios.get('http://localhost:8000/api/admin/industri', getHeaders()),
        axios.get('http://localhost:8000/api/admin/guru', getHeaders()),
      ]);
      setIndustriList(resInd.data);
      setGuruList(resGuru.data);
    } catch (err) {
      console.error('Error fetching dropdown list options:', err);
    }
  };

  useEffect(() => {
    fetchSiswa();
  }, [page, search, filterKelas, filterJurusan]);

  useEffect(() => {
    fetchHelpers();
  }, []);

  // Handle open Add Modal
  const openAddModal = () => {
    setFormData({
      nama: '',
      nisn: '',
      tanggal_lahir: '',
      kelas: KELAS_OPTIONS[0],
      jurusan: JURUSAN_OPTIONS[0],
      id_industri: '',
      id_guru_pembimbing: '',
    });
    setFieldErrors({});
    setError('');
    setShowAddModal(true);
  };

  // Handle open Edit Modal
  const openEditModal = async (s) => {
    setError('');
    setFieldErrors({});
    setSelectedSiswa(s);
    setSubmitLoading(true);
    try {
      // Get detailed student profile for editing
      const res = await axios.get(`http://localhost:8000/api/admin/siswa/${s.id}`, getHeaders());
      const details = res.data;
      
      setFormData({
        nama: details.nama,
        nisn: details.nisn,
        tanggal_lahir: details.tanggal_lahir || '',
        kelas: details.kelas || KELAS_OPTIONS[0],
        jurusan: details.jurusan || JURUSAN_OPTIONS[0],
        id_industri: details.industri ? details.industri.id : '',
        id_guru_pembimbing: details.guru_pembimbing ? details.guru_pembimbing.id : '',
      });
      setShowEditModal(true);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat detail siswa untuk diedit.');
    } finally {
      setSubmitLoading(false);
    }
  };

  // Handle open Delete Modal
  const openDeleteModal = (s) => {
    setSelectedSiswa(s);
    setShowDeleteModal(true);
  };

  // Submit Add Student
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError('');
    setFieldErrors({});

    const payload = {
      nama: formData.nama,
      nisn: formData.nisn,
      tanggal_lahir: formData.tanggal_lahir,
      kelas: formData.kelas,
      jurusan: formData.jurusan,
      id_industri: formData.id_industri ? Number(formData.id_industri) : null,
      id_guru_pembimbing: formData.id_guru_pembimbing ? Number(formData.id_guru_pembimbing) : null,
    };

    try {
      await axios.post('http://localhost:8000/api/admin/siswa', payload, getHeaders());
      setShowAddModal(false);
      fetchSiswa();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 422) {
        setFieldErrors(err.response.data.errors || {});
      } else {
        setError('Gagal menambahkan siswa baru. Periksa kembali jaringan server.');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  // Submit Edit Student
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError('');
    setFieldErrors({});

    const payload = {
      nama: formData.nama,
      nisn: formData.nisn,
      tanggal_lahir: formData.tanggal_lahir,
      kelas: formData.kelas,
      jurusan: formData.jurusan,
      id_industri: formData.id_industri ? Number(formData.id_industri) : null,
      id_guru_pembimbing: formData.id_guru_pembimbing ? Number(formData.id_guru_pembimbing) : null,
    };

    try {
      await axios.put(`http://localhost:8000/api/admin/siswa/${selectedSiswa.id}`, payload, getHeaders());
      setShowEditModal(false);
      fetchSiswa();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 422) {
        setFieldErrors(err.response.data.errors || {});
      } else {
        setError('Gagal memperbarui data siswa.');
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  // Submit Delete Student
  const handleDeleteSubmit = async () => {
    setSubmitLoading(true);
    setError('');
    try {
      await axios.delete(`http://localhost:8000/api/admin/siswa/${selectedSiswa.id}`, getHeaders());
      setShowDeleteModal(false);
      fetchSiswa();
    } catch (err) {
      console.error(err);
      setError('Gagal menghapus data siswa.');
    } finally {
      setSubmitLoading(false);
    }
  };

  // Pagination calculations
  const totalPages = Math.ceil(total / perPage) || 1;
  const startNumber = (page - 1) * perPage + 1;
  const endNumber = Math.min(page * perPage, total);

  return (
    <div className="siswa-page">
      <h1 className="page-title">Kelola Data Siswa</h1>
      {/* Search & Actions Panel */}
      <div className="siswa-header-panel">
        <div className="filter-bar">
          <div className="filter-item search-box">
            <input 
              type="text" 
              className="filter-input"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Cari nama atau NISN..."
            />
          </div>
          <div className="filter-item">
            <select 
              className="filter-select"
              value={filterKelas}
              onChange={(e) => { setFilterKelas(e.target.value); setPage(1); }}
            >
              <option value="">Semua Kelas</option>
              {KELAS_OPTIONS.map(k => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
          <div className="filter-item">
            <select 
              className="filter-select"
              value={filterJurusan}
              onChange={(e) => { setFilterJurusan(e.target.value); setPage(1); }}
            >
              <option value="">Semua Jurusan</option>
              {JURUSAN_OPTIONS.map(j => (
                <option key={j} value={j}>{j}</option>
              ))}
            </select>
          </div>
        </div>
        
        <button className="btn-add-siswa" onClick={openAddModal}>
          + Tambah Siswa
        </button>
      </div>

      {error && <div className="error-banner" style={{ margin: '1rem 0' }}>{error}</div>}

      {/* Table Section */}
      <div className="double-bezel-outer" style={{ marginTop: '1rem' }}>
        <div className="double-bezel-inner table-container" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-state">Memuat data siswa...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>No</th>
                  <th>Nama</th>
                  <th style={{ width: '130px' }}>NISN</th>
                  <th>Kelas</th>
                  <th>Jurusan</th>
                  <th>Industri</th>
                  <th>Guru Pembimbing</th>
                  <th style={{ width: '150px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {siswa.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="empty-state">Tidak ada data siswa ditemukan.</td>
                  </tr>
                ) : (
                  siswa.map((s, idx) => (
                    <tr key={s.id}>
                      <td>{startNumber + idx}</td>
                      <td className="font-name">{s.nama}</td>
                      <td className="font-mono">{s.nisn}</td>
                      <td>{s.kelas}</td>
                      <td><span className="badge-jurusan">{s.jurusan}</span></td>
                      <td>{s.industri || <span className="unassigned">- Belum diplot -</span>}</td>
                      <td>{s.guru_pembimbing || <span className="unassigned">- Belum diplot -</span>}</td>
                      <td className="action-buttons">
                        <button className="btn-edit" onClick={() => openEditModal(s)}>Edit</button>
                        <button className="btn-delete" onClick={() => openDeleteModal(s)}>Hapus</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}

          {/* Pagination Panel */}
          <div className="pagination-bar">
            <div className="pagination-info">
              Menampilkan <strong>{startNumber}</strong> - <strong>{endNumber}</strong> dari <strong>{total}</strong> siswa
            </div>
            <div className="pagination-controls">
              <button 
                className="btn-page" 
                onClick={() => setPage(p => Math.max(p - 1, 1))}
                disabled={page === 1}
              >
                Sebelumnya
              </button>
              <span className="page-number">Halaman {page} dari {totalPages}</span>
              <button 
                className="btn-page" 
                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Tambah Siswa Baru</h3>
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
                  <label className="form-label">NISN (10 Digit)</label>
                  <input 
                    type="text" 
                    maxLength="10"
                    className={`form-input ${fieldErrors.nisn ? 'input-error' : ''}`}
                    value={formData.nisn}
                    onChange={(e) => setFormData({...formData, nisn: e.target.value})}
                    required
                  />
                  {fieldErrors.nisn && <span className="field-error-text">{fieldErrors.nisn[0]}</span>}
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
                  <span className="field-help-text">Password default akan di-generate otomatis dari: DDMMYY + 3 digit terakhir NISN</span>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Kelas</label>
                    <select 
                      className="form-input"
                      value={formData.kelas}
                      onChange={(e) => setFormData({...formData, kelas: e.target.value})}
                    >
                      {KELAS_OPTIONS.map(k => (
                        <option key={k} value={k}>{k}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Jurusan</label>
                    <select 
                      className="form-input"
                      value={formData.jurusan}
                      onChange={(e) => setFormData({...formData, jurusan: e.target.value})}
                    >
                      {JURUSAN_OPTIONS.map(j => (
                        <option key={j} value={j}>{j}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Mitra Industri (Opsional)</label>
                  <select 
                    className="form-input"
                    value={formData.id_industri}
                    onChange={(e) => setFormData({...formData, id_industri: e.target.value})}
                  >
                    <option value="">-- Belum Ditempatkan --</option>
                    {industriList.map(i => (
                      <option key={i.id} value={i.id}>{i.nama_industri}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Guru Pembimbing (Opsional)</label>
                  <select 
                    className="form-input"
                    value={formData.id_guru_pembimbing}
                    onChange={(e) => setFormData({...formData, id_guru_pembimbing: e.target.value})}
                  >
                    <option value="">-- Belum Ditunjuk --</option>
                    {guruList.map(g => (
                      <option key={g.id} value={g.id}>{g.nama}</option>
                    ))}
                  </select>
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
              <h3>Edit Data Siswa</h3>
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
                  <label className="form-label">NISN (10 Digit)</label>
                  <input 
                    type="text" 
                    maxLength="10"
                    className={`form-input ${fieldErrors.nisn ? 'input-error' : ''}`}
                    value={formData.nisn}
                    onChange={(e) => setFormData({...formData, nisn: e.target.value})}
                    required
                  />
                  {fieldErrors.nisn && <span className="field-error-text">{fieldErrors.nisn[0]}</span>}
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

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Kelas</label>
                    <select 
                      className="form-input"
                      value={formData.kelas}
                      onChange={(e) => setFormData({...formData, kelas: e.target.value})}
                    >
                      {KELAS_OPTIONS.map(k => (
                        <option key={k} value={k}>{k}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Jurusan</label>
                    <select 
                      className="form-input"
                      value={formData.jurusan}
                      onChange={(e) => setFormData({...formData, jurusan: e.target.value})}
                    >
                      {JURUSAN_OPTIONS.map(j => (
                        <option key={j} value={j}>{j}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Mitra Industri (Opsional)</label>
                  <select 
                    className="form-input"
                    value={formData.id_industri}
                    onChange={(e) => setFormData({...formData, id_industri: e.target.value})}
                  >
                    <option value="">-- Belum Ditempatkan --</option>
                    {industriList.map(i => (
                      <option key={i.id} value={i.id}>{i.nama_industri}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Guru Pembimbing (Opsional)</label>
                  <select 
                    className="form-input"
                    value={formData.id_guru_pembimbing}
                    onChange={(e) => setFormData({...formData, id_guru_pembimbing: e.target.value})}
                  >
                    <option value="">-- Belum Ditunjuk --</option>
                    {guruList.map(g => (
                      <option key={g.id} value={g.id}>{g.nama}</option>
                    ))}
                  </select>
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
              <h3>Konfirmasi Hapus Siswa</h3>
              <button className="btn-close" onClick={() => setShowDeleteModal(false)}>&times;</button>
            </div>
            <div className="modal-body" style={{ padding: '1.5rem 2rem' }}>
              <p>Apakah Anda yakin ingin menghapus data siswa bernama <strong>{selectedSiswa?.nama}</strong> (NISN: {selectedSiswa?.nisn})?</p>
              <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '0.5rem' }}>Peringatan: Tindakan ini permanen dan tidak dapat dibatalkan.</p>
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
