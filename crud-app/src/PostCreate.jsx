import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PostCreate.css';

const PostCreate = () => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Загрузка черновика из localStorage
  useState(() => {
    const draft = localStorage.getItem('postDraft');
    if (draft) {
      setContent(draft);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('http://localhost:7070/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: 0,
          content: content.trim()
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      // Очищаем черновик
      localStorage.removeItem('postDraft');
      navigate('/');
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    // Сохраняем в localStorage как черновик
    if (content.trim()) {
      localStorage.setItem('postDraft', content);
    } else {
      localStorage.removeItem('postDraft');
    }
    navigate('/');
  };

  const handleChange = (e) => {
    setContent(e.target.value);
  };

  return (
    <div className="post-create">
      <div className="create-card">
        <div className="card-header">
          <h2>Create Post</h2>
          <button 
            className="close-btn"
            onClick={handleCancel}
            disabled={loading}
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="create-form">
          <div className="author-info">
            <img 
              src="https://via.placeholder.com/50" 
              alt="Author" 
              className="author-avatar"
            />
            <span className="author-name">User</span>
          </div>
          
          <textarea
            value={content}
            onChange={handleChange}
            placeholder="What's on your mind?"
            className="content-input"
            disabled={loading}
            rows={4}
          />
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="publish-btn"
              disabled={!content.trim() || loading}
            >
              {loading ? 'Publishing...' : 'Опубликовать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostCreate;