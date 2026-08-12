import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FileUploader from '../components/FileUploader';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { Sparkles, Code, Server, Layers, Cpu } from 'lucide-react';

const ProjectGenerator = () => {
  const location = useLocation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techStack, setTechStack] = useState('MongoDB, Express, React, Node.js, Ollama, Docker');
  const [generating, setGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState('');

  useEffect(() => {
    if (location.state?.project) {
      const proj = location.state.project;
      setTitle(proj.title || '');
      setDescription(proj.description || '');
      setTechStack(Array.isArray(proj.techStack) ? proj.techStack.join(', ') : proj.techStack || '');
      setGeneratedOutput(proj.architecture || '');
    }
  }, [location.state]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!title) return;

    const finalDescription = description.trim() || `Generate full architecture and code blueprint for ${title}`;

    setGenerating(true);
    setGeneratedOutput('');

    try {
      const response = await fetch('/api/ai/generate-project', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ title, description: finalDescription, techStack }),
      });

      if (!response.ok) throw new Error('Generation failed');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split('\n\n');
        buffer = parts.pop(); // Keep incomplete trailing chunk in buffer

        for (const part of parts) {
          const lines = part.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.replace('data: ', ''));
                if (data.chunk) {
                  fullText += data.chunk;
                  setGeneratedOutput(fullText);
                } else if (data.error) {
                  fullText += '\n\n**Error:** ' + data.error;
                  setGeneratedOutput(fullText);
                }
              } catch (e) {}
            }
          }
        }
      }

      setGenerating(false);
    } catch (err) {
      console.error(err);
      setGeneratedOutput((prev) => prev ? prev + '\n\n**Error:** ' + err.message : '**Error:** Failed to generate project. Make sure backend and Ollama are running.');
      setGenerating(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles color="#06b6d4" /> AI Project Generator & System Architect
        </h2>
        <p style={{ color: '#9ca3af', marginTop: '0.25rem' }}>
          Input your project concept or upload specs. Ollama <code style={{ color: '#06b6d4' }}>llama3.2:3b</code> will generate full file structures, DB schemas, Mermaid diagrams, and code components.
        </p>

        {/* Mandatory Features Checklist Badges */}
        <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {[
            'Authentication', 'Database Schema', 'AI Integration', 'Chat Interface',
            'Streaming Responses', 'Markdown Support', 'File Upload', 'PDF Analysis',
            'Image Analysis', 'API Specs & Docs', 'README', 'Mermaid Architecture Diagram'
          ].map((feature, i) => (
            <span key={i} style={{ fontSize: '0.75rem', background: 'rgba(6, 182, 212, 0.12)', color: '#06b6d4', padding: '0.25rem 0.65rem', borderRadius: '12px', border: '1px solid rgba(6, 182, 212, 0.3)', fontWeight: 500 }}>
              ✓ {feature}
            </span>
          ))}
        </div>
      </div>

      <FileUploader onAnalysisComplete={(extractedData) => {
        setGeneratedOutput((prev) => prev + '\n\n### Document Analysis Insights:\n' + extractedData);
      }} />

      {/* Generator Form */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', color: '#9ca3af', marginBottom: '0.4rem' }}>Project Title</label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="e.g. E-Commerce Microservice Platform, Real-time Collaborative Canvas"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', color: '#9ca3af', marginBottom: '0.4rem' }}>Tech Stack (Comma Separated)</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. MERN Stack, Docker, Redis, TailwindCSS"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', color: '#9ca3af', marginBottom: '0.4rem' }}>
              Detailed Project Requirements & Features <span style={{ fontSize: '0.78rem', color: '#6b7280', fontWeight: 400 }}>(Optional)</span>
            </label>
            <textarea
              rows={5}
              className="input-field"
              placeholder="Describe user authentication, data models, third-party APIs, streaming features, deployment requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          <button type="submit" disabled={generating} className="btn-primary" style={{ alignSelf: 'flex-start', padding: '0.85rem 2rem' }}>
            <Cpu size={18} /> {generating ? 'Ollama is generating architecture & code...' : 'Generate AI Project Architecture'}
          </button>
        </form>
      </div>

      {/* Live Generated Output */}
      {generatedOutput && (
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#06b6d4', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={22} /> Generated Architecture & Project Blueprint
          </h3>
          <MarkdownRenderer content={generatedOutput} />
        </div>
      )}
    </div>
  );
};

export default ProjectGenerator;
