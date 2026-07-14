import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Penempatan() {
  // Data lists from API
  const [siswa, setSiswa] = useState([]);
  const [industriList, setIndustriList] = useState([]);
  const [guruList, setGuruList] = useState([]);

  // Draft changes state (tracks local dropdown edits per student ID)
  // format: { [studentId]: { id_industri: number/null, id_guru_pembimbing: number/null } }
  const [drafts, setDrafts] = useState({});

  // Loading & Error states
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState({}); // tracks loading state per student save: { [studentId]: boolean }
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Tab state (show "Belum Lengkap" or "Sudah Lengkap")
  const [activeTab, setActiveTab] = useState('belum'); // 'belum' or 'sudah'

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  // Fetch all necessary data
  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const [resSiswa, resInd, resGuru] = await Promise.all([
        axios.get('http://localhost:8000/api/admin/siswa?per_page=9999', getHeaders()),
        axios.get('http://localhost:8000/api/admin/industri', getHeaders()),
        axios.get('http://localhost:8000/api/admin/guru', getHeaders()),
      ]);

      setSiswa(resSiswa.data.data);
      setIndustriList(resInd.data);
      setGuruList(resGuru.data);
      setDrafts({}); // reset draft states after fresh fetch
    } catch (err) {
      console.error(err);
      setError('Gagal memuat data penempatan dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Helper to find initial IDs based on name strings from siswa list
  const getInitialIds = (s) => {
    const matchedInd = industriList.find(i => i.nama === s.industri);
    const matchedGuru = guruList.find(g => g.nama === s.guru_pembimbing);

    return {
      id_industri: matchedInd ? matchedInd.id : '',
      id_guru_pembimbing: matchedGuru ? matchedGuru.id : '',
    };
  };

  // Handle dropdown change
  const handleSelectChange = (studentId, field, value) => {
    const s = siswa.find(item => item.id === studentId);
    if (!s) return;

    const initials = getInitialIds(s);
    const currentDraft = drafts[studentId] || {
      id_industri: initials.id_industri,
      id_guru_pembimbing: initials.id_guru_pembimbing,
    };

    const updatedDraft = {
      ...currentDraft,
      [field]: value === '' ? '' : Number(value),
    };

    // If the updated draft matches the initial values, delete it from drafts to clean up
    if (
      updatedDraft.id_industri === initials.id_industri &&
      updatedDraft.id_guru_pembimbing === initials.id_guru_pembimbing
    ) {
      const nextDrafts = { ...drafts };
      delete nextDrafts[studentId];
      setDrafts(nextDrafts);
    } else {
      setDrafts({
        ...drafts,
        [studentId]: updatedDraft,
      });
    }
  };

  // Save student placement
  const handleSave = async (studentId) => {
    const s = siswa.find(item => item.id === studentId);
    if (!s) return;

    const initials = getInitialIds(s);
    const currentDraft = drafts[studentId] || {
      id_industri: initials.id_industri,
      id_guru_pembimbing: initials.id_guru_pembimbing,
    };

    setSaveLoading(prev => ({ ...prev, [studentId]: true }));
    setError('');
    setSuccessMsg('');

    const payload = {
      id_industri: currentDraft.id_industri === '' ? null : currentDraft.id_industri,
      id_guru_pembimbing: currentDraft.id_guru_pembimbing === '' ? null : currentDraft.id_guru_pembimbing,
    };

    try {
      await axios.put(`http://localhost:8000/api/admin/siswa/${studentId}/penempatan`, payload, getHeaders());
      setSuccessMsg(`Penempatan untuk siswa ${s.nama} berhasil disimpan!`);
      
      // Update local student values to reflect saved state without a full reload
      const matchedIndName = industriList.find(i => i.id === payload.id_industri)?.nama || null;
      const matchedGuruName = guruList.find(g => g.id === payload.id_guru_pembimbing)?.nama || null;
      
      setSiswa(prev => prev.map(item => {
        if (item.id === studentId) {
          return {
            ...item,
            industri: matchedIndName,
            guru_pembimbing: matchedGuruName,
          };
        }
        return item;
      }));

      // Clear draft for this student
      const nextDrafts = { ...drafts };
      delete nextDrafts[studentId];
      setDrafts(nextDrafts);
    } catch (err) {
      console.error(err);
      setError(`Gagal menyimpan penempatan untuk ${s.nama}.`);
    } finally {
      setSaveLoading(prev => ({ ...prev, [studentId]: false }));
    }
  };

  // Categorize students
  const belumLengkapSiswa = siswa.filter(s => !s.industri || !s.guru_pembimbing);
  const sudahLengkapSiswa = siswa.filter(s => s.industri && s.guru_pembimbing);

  const displayedSiswa = activeTab === 'belum' ? belumLengkapSiswa : sudahLengkapSiswa;

  return (
    <div className="penempatan-page">
      <h1 className="page-title">Plot Penempatan Siswa</h1>

      {/* Tabs Menu */}
      <div className="siswa-header-panel" style={{ marginBottom: '1.5rem' }}>
        <div className="filter-bar" style={{ gap: '0.5rem' }}>
          <button 
            className={`btn-page ${activeTab === 'belum' ? 'active-db' : ''}`}
            style={{ padding: '0.6rem 1.25rem', borderRadius: '8px' }}
            onClick={() => setActiveTab('belum')}
          >
            Belum Lengkap ({belumLengkapSiswa.length})
          </button>
          <button 
            className={`btn-page ${activeTab === 'sudah' ? 'active-db' : ''}`}
            style={{ padding: '0.6rem 1.25rem', borderRadius: '8px' }}
            onClick={() => setActiveTab('sudah')}
          >
            Sudah Lengkap ({sudahLengkapSiswa.length})
          </button>
        </div>

        <button className="btn-add-siswa" onClick={fetchData} disabled={loading}>
          🔄 Refresh Data
        </button>
      </div>

      {error && <div className="error-banner" style={{ margin: '1rem 0' }}>{error}</div>}
      {successMsg && (
        <div className="error-banner" style={{ margin: '1rem 0', backgroundColor: '#ECFDF5', borderColor: '#A7F3D0', color: '#047857' }}>
          {successMsg}
        </div>
      )}

      {/* Table Section */}
      <div className="double-bezel-outer" style={{ marginTop: '0.5rem' }}>
        <div className="double-bezel-inner table-container" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-state">Memuat data penempatan siswa...</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>No</th>
                  <th style={{ width: '220px' }}>Nama Siswa</th>
                  <th style={{ width: '130px' }}>Kelas / Jurusan</th>
                  <th>Mitra Industri</th>
                  <th>Guru Pembimbing</th>
                  <th style={{ width: '140px', textAlign: 'center' }}>Status</th>
                  <th style={{ width: '120px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {displayedSiswa.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      Tidak ada siswa dalam kategori ini.
                    </td>
                  </tr>
                ) : (
                  displayedSiswa.map((s, idx) => {
                    const initials = getInitialIds(s);
                    const currentDraft = drafts[s.id] || initials;
                    const isChanged = !!drafts[s.id];
                    const isFullyAssigned = currentDraft.id_industri && currentDraft.id_guru_pembimbing;

                    return (
                      <tr key={s.id}>
                        <td>{idx + 1}</td>
                        <td className="font-name">{s.nama}</td>
                        <td>
                          <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#475569' }}>
                            {s.kelas}
                          </span>
                          <span className="badge-jurusan" style={{ marginLeft: '0.5rem' }}>
                            {s.jurusan}
                          </span>
                        </td>
                        <td>
                          <select 
                            className="filter-select"
                            style={{ padding: '0.45rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' }}
                            value={currentDraft.id_industri}
                            onChange={(e) => handleSelectChange(s.id, 'id_industri', e.target.value)}
                          >
                            <option value="">-- Pilih Industri --</option>
                            {industriList.map(i => (
                              <option key={i.id} value={i.id}>{i.nama}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <select 
                            className="filter-select"
                            style={{ padding: '0.45rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' }}
                            value={currentDraft.id_guru_pembimbing}
                            onChange={(e) => handleSelectChange(s.id, 'id_guru_pembimbing', e.target.value)}
                          >
                            <option value="">-- Pilih Guru --</option>
                            {guruList.map(g => (
                              <option key={g.id} value={g.id}>{g.nama}</option>
                            ))}
                          </select>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          {isFullyAssigned ? (
                            <span 
                              className="badge-jurusan" 
                              style={{ backgroundColor: '#ECFDF5', color: '#047857', border: '1px solid #A7F3D0' }}
                            >
                              🟢 Lengkap (Teal)
                            </span>
                          ) : (
                            <span 
                              className="badge-jurusan" 
                              style={{ backgroundColor: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' }}
                            >
                              🟡 Belum Lengkap
                            </span>
                          )}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <button 
                            className="btn-add-siswa" 
                            style={{ 
                              padding: '0.4rem 0.85rem', 
                              borderRadius: '6px', 
                              fontSize: '0.75rem',
                              backgroundColor: isChanged ? '#0F766E' : '#94A3B8',
                              cursor: isChanged ? 'pointer' : 'not-allowed',
                              boxShadow: 'none'
                            }}
                            disabled={!isChanged || saveLoading[s.id]}
                            onClick={() => handleSave(s.id)}
                          >
                            {saveLoading[s.id] ? 'Simpan...' : 'Simpan'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
