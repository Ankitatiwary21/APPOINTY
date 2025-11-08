import { useState, useEffect } from 'react';
import axios from 'axios';
import ReaderMode from '../components/ReaderMode';

const Dashboard = () => {
  const [contents, setContents] = useState([]);
  const [formData, setFormData] = useState({
    userId: '',
    title: '',
    url: '',
    type: '',
    text: ''
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [currentUserId, setCurrentUserId] = useState('');
  const [selectedContent, setSelectedContent] = useState(null);

  const { userId, title, url, type, text } = formData;

  // (prefill moved below after fetchContent is defined)

  // Fetch content for a user
  const fetchContent = async (uid) => {
    if (!uid) {
      setError('Please enter a User ID to fetch content');
      return;
    }

    setFetchLoading(true);
    setError('');

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${API_BASE}/api/content?userId=${uid}`);
      setContents(response.data.data);
      setCurrentUserId(uid);
      console.log('Content fetched:', response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch content');
      console.error('Fetch error:', err);
    } finally {
      setFetchLoading(false);
    }
  };

  // If logged in, prefill userId from stored user and auto-fetch
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('user'));
      if (stored && stored.id) {
        setFormData((f) => ({ ...f, userId: stored.id }));
        setCurrentUserId(stored.id);
        // auto-fetch
        fetchContent(stored.id);
      }
    } catch (e) {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${API_BASE}/api/content`, {
        userId,
        title,
        url,
        type,
        text,
      });

      setMessage('Content added successfully! Processing in background...');
      setFormData({ ...formData, title: '', url: '', type: '', text: '' });

      // Refresh content list after a short delay (to allow background processing)
      setTimeout(() => {
        if (userId) {
          fetchContent(userId);
        }
      }, 1000);

      console.log('Content added:', response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add content');
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  const openReaderMode = (content) => {
    setSelectedContent(content);
  };

  const closeReaderMode = () => {
    setSelectedContent(null);
  };

  // If reader mode is active, show only the reader
  if (selectedContent) {
    return <ReaderMode content={selectedContent} onClose={closeReaderMode} />;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '50px auto', padding: '20px' }}>
      <h2>Content Dashboard</h2>

      {/* Fetch Content Section */}
      <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <h3>Fetch Content</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="Enter User ID"
            value={currentUserId}
            onChange={(e) => setCurrentUserId(e.target.value)}
            style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button
            onClick={() => fetchContent(currentUserId)}
            disabled={fetchLoading}
            style={{
              padding: '8px 20px',
              backgroundColor: '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: fetchLoading ? 'not-allowed' : 'pointer',
              opacity: fetchLoading ? 0.7 : 1
            }}
          >
            {fetchLoading ? 'Loading...' : 'Fetch Content'}
          </button>
        </div>
      </div>

      {message && (
        <div style={{ padding: '10px', marginBottom: '10px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px' }}>
          {message}
        </div>
      )}

      {error && (
        <div style={{ padding: '10px', marginBottom: '10px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '4px' }}>
          {error}
        </div>
      )}

      {/* Add Content Form */}
      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '4px' }}>
        <h3>Add New Content</h3>
        <form onSubmit={onSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="userId" style={{ display: 'block', marginBottom: '5px' }}>User ID *</label>
            <input
              type="text"
              id="userId"
              name="userId"
              value={userId}
              onChange={onChange}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="title" style={{ display: 'block', marginBottom: '5px' }}>Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={onChange}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="type" style={{ display: 'block', marginBottom: '5px' }}>Type *</label>
            <select
              id="type"
              name="type"
              value={type}
              onChange={onChange}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            >
              <option value="">Select type</option>
              <option value="article">Article</option>
              <option value="video">Video</option>
              <option value="note">Note</option>
              <option value="link">Link</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="url" style={{ display: 'block', marginBottom: '5px' }}>URL</label>
            <input
              type="url"
              id="url"
              name="url"
              value={url}
              onChange={onChange}
              placeholder="https://example.com"
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="text" style={{ display: 'block', marginBottom: '5px' }}>Text/Description</label>
            <textarea
              id="text"
              name="text"
              value={text}
              onChange={onChange}
              rows="4"
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Adding...' : 'Add Content'}
          </button>
        </form>
      </div>

      {/* Content List */}
      <div>
        <h3>Saved Content ({contents.length})</h3>
        {contents.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
            No content found. Add some content or fetch using a User ID.
          </p>
        ) : (
          <div>
            {contents.map((content) => (
              <div
                key={content._id}
                style={{
                  padding: '15px',
                  marginBottom: '15px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: '#fff',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>{content.title}</h4>

                <div style={{ marginBottom: '8px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 8px',
                      backgroundColor: '#e9ecef',
                      borderRadius: '3px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase'
                    }}
                  >
                    {content.type}
                  </span>
                </div>

                {content.url && (
                  <p style={{ margin: '8px 0' }}>
                    <strong>URL:</strong>{' '}
                    <a href={content.url} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff' }}>
                      {content.url}
                    </a>
                  </p>
                )}

                {content.text && (
                  <p style={{ margin: '8px 0', color: '#666' }}>
                    <strong>Description:</strong> {content.text}
                  </p>
                )}

                <p style={{ margin: '8px 0', fontSize: '12px', color: '#999' }}>
                  <strong>Created:</strong> {new Date(content.createdAt).toLocaleString()}
                </p>

                {content.userId && typeof content.userId === 'object' && (
                  <p style={{ margin: '8px 0', fontSize: '12px', color: '#999' }}>
                    <strong>User:</strong> {content.userId.name} ({content.userId.email})
                  </p>
                )}

                <button
                  onClick={() => openReaderMode(content)}
                  style={{
                    marginTop: '15px',
                    padding: '8px 16px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#0056b3';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#007bff';
                  }}
                >
                  📖 Read Article
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
