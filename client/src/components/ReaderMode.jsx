import { useState } from 'react';

const ReaderMode = ({ content, onClose }) => {
  const [fontSize, setFontSize] = useState(18);
  const [fontFamily, setFontFamily] = useState('Georgia, serif');

  if (!content) return null;

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 28));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 14));

  const changeFontFamily = (family) => setFontFamily(family);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#f5f5f5',
        zIndex: 1000,
        overflowY: 'auto'
      }}
    >
      {/* Header Controls */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          backgroundColor: 'white',
          borderBottom: '1px solid #e0e0e0',
          padding: '15px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          zIndex: 1001
        }}
      >
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 16px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ← Back
          </button>

          <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
            <button
              onClick={decreaseFontSize}
              title="Decrease font size"
              style={{
                padding: '6px 12px',
                backgroundColor: '#e9ecef',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              A-
            </button>
            <span style={{ padding: '0 10px', fontSize: '14px', color: '#666' }}>
              {fontSize}px
            </span>
            <button
              onClick={increaseFontSize}
              title="Increase font size"
              style={{
                padding: '6px 12px',
                backgroundColor: '#e9ecef',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              A+
            </button>
          </div>

          <div style={{ display: 'flex', gap: '5px' }}>
            <button
              onClick={() => changeFontFamily('Georgia, serif')}
              style={{
                padding: '6px 12px',
                backgroundColor: fontFamily === 'Georgia, serif' ? '#007bff' : '#e9ecef',
                color: fontFamily === 'Georgia, serif' ? 'white' : '#333',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                fontFamily: 'Georgia, serif'
              }}
            >
              Serif
            </button>
            <button
              onClick={() => changeFontFamily('Arial, sans-serif')}
              style={{
                padding: '6px 12px',
                backgroundColor: fontFamily === 'Arial, sans-serif' ? '#007bff' : '#e9ecef',
                color: fontFamily === 'Arial, sans-serif' ? 'white' : '#333',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                fontFamily: 'Arial, sans-serif'
              }}
            >
              Sans
            </button>
            <button
              onClick={() => changeFontFamily('"Courier New", monospace')}
              style={{
                padding: '6px 12px',
                backgroundColor: fontFamily === '"Courier New", monospace' ? '#007bff' : '#e9ecef',
                color: fontFamily === '"Courier New", monospace' ? 'white' : '#333',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
                fontFamily: '"Courier New", monospace'
              }}
            >
              Mono
            </button>
          </div>
        </div>

        <div
          style={{
            padding: '6px 12px',
            backgroundColor: '#e7f3ff',
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            color: '#0066cc'
          }}
        >
          {content.type}
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          maxWidth: '700px',
          margin: '0 auto',
          padding: '40px 20px',
          backgroundColor: 'white',
          minHeight: 'calc(100vh - 80px)',
          boxShadow: '0 0 20px rgba(0,0,0,0.1)'
        }}
      >
        {/* Article Header */}
        <article>
          <header style={{ marginBottom: '30px', borderBottom: '2px solid #e0e0e0', paddingBottom: '20px' }}>
            <h1
              style={{
                fontSize: `${fontSize + 8}px`,
                fontFamily: fontFamily,
                lineHeight: '1.3',
                marginBottom: '15px',
                color: '#222'
              }}
            >
              {content.title}
            </h1>

            {content.url && (
              <div style={{ marginBottom: '10px' }}>
                <a
                  href={content.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#007bff',
                    textDecoration: 'none',
                    fontSize: '14px',
                    wordBreak: 'break-all'
                  }}
                >
                  🔗 {content.url}
                </a>
              </div>
            )}

            <div style={{ fontSize: '14px', color: '#999', marginTop: '10px' }}>
              <span>📅 {new Date(content.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
              {content.userId && typeof content.userId === 'object' && (
                <span style={{ marginLeft: '15px' }}>
                  👤 {content.userId.name}
                </span>
              )}
            </div>
          </header>

          {/* Article Body */}
          <div
            style={{
              fontSize: `${fontSize}px`,
              fontFamily: fontFamily,
              lineHeight: '1.8',
              color: '#333',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word'
            }}
          >
            {content.text || (
              <p style={{ color: '#999', fontStyle: 'italic' }}>
                No content text available. This item only contains a title and URL.
              </p>
            )}
          </div>

          {/* Footer */}
          <footer
            style={{
              marginTop: '50px',
              paddingTop: '20px',
              borderTop: '1px solid #e0e0e0',
              textAlign: 'center'
            }}
          >
            <button
              onClick={onClose}
              style={{
                padding: '12px 30px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Close Reader
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
};

export default ReaderMode;
