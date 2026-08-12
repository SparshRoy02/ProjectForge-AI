import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { PlusCircle, Folder, Clock, Trash2, Cpu, CheckCircle2, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [chats, setChats] = useState([]);
  const [aiHealth, setAiHealth] = useState({ available: false, models: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [projRes, chatRes, healthRes] = await Promise.all([
        axios.get('/api/data/projects').catch(() => ({ data: { projects: [] } })),
        axios.get('/api/data/chats').catch(() => ({ data: { chats: [] } })),
        axios.get('/api/ai/health').catch(() => ({ data: { available: false, models: [] } })),
      ]);

      setProjects(projRes.data.projects || []);
      setChats(chatRes.data.chats || []);
      setAiHealth(healthRes.data || { available: false, models: [] });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (id) => {
    try {
      await axios.delete(`/api/data/projects/${id}`);
      setProjects(projects.filter(p => p._id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* AI Engine Status Banner */}
      <div className="glass-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.6rem', borderRadius: '10px' }}>
            <Cpu size={24} color="#06b6d4" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Ollama Local AI Status</h3>
            <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
              Target Model: <code style={{ color: '#06b6d4' }}>llama3.2:3b</code>
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: aiHealth.available ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)', padding: '0.5rem 1rem', borderRadius: '20px', border: `1px solid ${aiHealth.available ? '#22c55e' : '#ef4444'}` }}>
          {aiHealth.available ? (
            <>
              <CheckCircle2 size={16} color="#22c55e" />
              <span style={{ fontSize: '0.85rem', color: '#22c55e', fontWeight: 600 }}>Ollama Online ({aiHealth.models.length} Models Installed)</span>
            </>
          ) : (
            <>
              <AlertTriangle size={16} color="#ef4444" />
              <span style={{ fontSize: '0.85rem', color: '#ef4444', fontWeight: 600 }}>Ollama Offline (Start `ollama serve`)</span>
            </>
          )}
        </div>
      </div>

      {/* Main Actions Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Your AI Architecture Workspace</h2>
        <Link to="/generate" className="btn-primary">
          <PlusCircle size={18} /> Generate New Project
        </Link>
      </div>

      {/* Projects Grid */}
      <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Folder size={20} color="#06b6d4" /> Generated Projects ({projects.length})
      </h3>

      {loading ? (
        <div style={{ color: '#9ca3af', textAlign: 'center', padding: '3rem' }}>Loading workspace...</div>
      ) : projects.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#9ca3af' }}>
          <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>No projects generated yet.</p>
          <Link to="/generate" className="btn-primary" style={{ display: 'inline-flex' }}>
            <PlusCircle size={18} /> Create Your First Project
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {projects.map((proj) => (
            <div key={proj._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontSize: '1.2rem', color: '#f9fafb', fontWeight: 600 }}>{proj.title}</h4>
                  <button onClick={() => handleDeleteProject(proj._id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#9ca3af', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {proj.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                  {proj.techStack?.map((tech, i) => (
                    <span key={i} style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc', fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.8rem', color: '#6b7280' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} /> {new Date(proj.createdAt).toLocaleDateString()}
                </span>
                <Link to="/generate" state={{ project: proj }} style={{ color: '#06b6d4', textDecoration: 'none', fontWeight: 600 }}>
                  View Architecture &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
