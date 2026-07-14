import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Siswa from './pages/Siswa';
import Guru from './pages/Guru';
import Industri from './pages/Industri';
import Rekap from './pages/Rekap';
import Penempatan from './pages/Penempatan';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Dashboard Routes */}
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="siswa" element={<Siswa />} />
          <Route path="guru" element={<Guru />} />
          <Route path="industri" element={<Industri />} />
          <Route path="penempatan" element={<Penempatan />} />
          <Route path="rekap" element={<Rekap />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
