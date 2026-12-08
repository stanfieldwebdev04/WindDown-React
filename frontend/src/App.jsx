import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/navbar.jsx';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Settings from './pages/Settings.jsx';
import BrainDump from './pages/BrainDump.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/braindump" element={<BrainDump />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}