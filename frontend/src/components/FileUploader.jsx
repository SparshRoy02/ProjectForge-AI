import React, { useState } from 'react';
import { Upload, FileText, Image, AlertCircle } from 'lucide-react';
import axios from 'axios';

const FileUploader = ({ onAnalysisComplete }) => {
  const [file, setFile] = useState(null);
  const [prompt, setPrompt] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setError('');
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file && !prompt) {
      return setError('Please select a file or enter a custom prompt/topic to analyze.');
    }

    setAnalyzing(true);
    setError('');

    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('prompt', prompt || 'Analyze this document/image for architecture & code requirements.');

    try {
      const response = await fetch('/api/ai/analyze-file', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      if (!response.ok) throw new Error('File analysis failed');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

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
                  fullResult += data.chunk;
                  onAnalysisComplete(fullResult);
                }
              } catch (e) {}
            }
          }
        }
      }

      setAnalyzing(false);
    } catch (err) {
      setError(err.message || 'File processing failed');
      setAnalyzing(false);
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Upload size={18} color="#06b6d4" /> File & Image AI Analyzer <span style={{ fontSize: '0.78rem', color: '#6b7280', fontWeight: 400, marginLeft: '0.4rem' }}>(Optional — PDF, PNG, JPG)</span>
      </h3>

      <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ border: '2px dashed rgba(255,255,255,0.15)', borderRadius: '8px', padding: '1.5rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)' }}>
          <input
            type="file"
            id="fileInput"
            onChange={handleFileChange}
            accept=".pdf,.png,.jpg,.jpeg,.txt,.md"
            style={{ display: 'none' }}
          />
          <label htmlFor="fileInput" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            {file ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#06b6d4' }}>
                {file.type === 'application/pdf' ? <FileText size={24} /> : <Image size={24} />}
                <span style={{ fontWeight: 600 }}>{file.name}</span> ({Math.round(file.size / 1024)} KB)
              </div>
            ) : (
              <>
                <Upload size={32} color="#6b7280" />
                <span style={{ color: '#9ca3af' }}>Click or Drag PDF Document / Architecture Diagram Image</span>
              </>
            )}
          </label>
        </div>

        <input
          type="text"
          placeholder="Custom Analysis Prompt (Optional e.g., Extract DB Schema or Component Hierarchy)..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="input-field"
        />

        {error && (
          <div style={{ color: '#ef4444', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <button type="submit" disabled={analyzing} className="btn-primary" style={{ alignSelf: 'flex-start' }}>
          {analyzing ? 'Analyzing with Ollama...' : 'Analyze Document / Image'}
        </button>
      </form>
    </div>
  );
};

export default FileUploader;
