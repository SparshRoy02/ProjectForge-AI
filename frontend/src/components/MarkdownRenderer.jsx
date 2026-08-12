import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ArchitectureDiagram from './ArchitectureDiagram';

const MarkdownRenderer = ({ content }) => {
  if (!content) return null;

  // Extract mermaid code block if present
  const mermaidMatch = content.match(/```mermaid\n([\s\S]*?)\n```/);
  const mermaidChart = mermaidMatch ? mermaidMatch[1] : null;

  return (
    <div className="markdown-body" style={{ color: '#e2e8f0', fontSize: '0.95rem', lineHeight: '1.6' }}>
      {mermaidChart && (
        <div style={{ marginBottom: '1.5rem' }}>
          <ArchitectureDiagram chartDefinition={mermaidChart} />
        </div>
      )}
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
