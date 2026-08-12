import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: true,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'Outfit, sans-serif',
});

const ArchitectureDiagram = ({ chartDefinition }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (chartDefinition && containerRef.current) {
      try {
        containerRef.current.removeAttribute('data-processed');
        containerRef.current.innerHTML = chartDefinition;
        mermaid.contentLoaded();
      } catch (err) {
        console.error('[Mermaid Render Error]', err);
      }
    }
  }, [chartDefinition]);

  if (!chartDefinition) return null;

  return (
    <div style={{ background: '#0d1117', padding: '1.5rem', borderRadius: '12px', overflowX: 'auto', border: '1px solid rgba(255,255,255,0.1)' }}>
      <h4 style={{ color: '#06b6d4', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        System Architecture Diagram
      </h4>
      <div className="mermaid" ref={containerRef}>
        {chartDefinition}
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
