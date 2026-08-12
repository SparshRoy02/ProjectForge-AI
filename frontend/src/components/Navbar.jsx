import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Cpu, LayoutDashboard, PlusCircle, MessageSquare, LogOut, Code, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, padding: '0.9rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ background: 'var(--accent-gradient)', padding: '0.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center' }}>
          <Cpu size={22} color="white" />
        </div>
        <div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AI PROJECT GENERATOR
          </span>
          <span style={{ fontSize: '0.75rem', display: 'block', color: 'var(--accent-secondary)', marginTop: '-2px', fontWeight: 600 }}>
            Powered by Ollama llama3.2:3b
          </span>
        </div>
      </Link>

      {user ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link
            to="/dashboard"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: location.pathname === '/dashboard' ? '#06b6d4' : '#9ca3af',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            <LayoutDashboard size={18} /> Dashboard
          </Link>

          <Link
            to="/generate"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: location.pathname === '/generate' ? '#06b6d4' : '#9ca3af',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            <PlusCircle size={18} /> New Generator
          </Link>

          <Link
            to="/chat"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: location.pathname === '/chat' ? '#06b6d4' : '#9ca3af',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            <MessageSquare size={18} /> AI Chat
          </Link>

          <div style={{ height: '24px', width: '1px', background: 'var(--border-color)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.9rem', color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={16} color="#06b6d4" /> {user.name}
            </span>
            <button onClick={handleLogout} className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/login" className="btn-secondary">Login</Link>
          <Link to="/register" className="btn-primary">Register</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
