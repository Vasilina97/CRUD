import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PostCreate.css';

const PostCreate = () => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const draft = localStorage.getItem('postDraft');
    if (draft) {
      setContent(draft);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Поле не может быть пустым');
      return;
    }

    setLoading(true);
    setError('');
    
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
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      localStorage.removeItem('postDraft');
      navigate('/');
    } catch (err) {
      setError('Ошибка при создании поста: ' + err.message);
      console.error('Error creating post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (content.trim()) {
      localStorage.setItem('postDraft', content);
    } else {
      localStorage.removeItem('postDraft');
    }
    navigate('/');
  };

  const handleChange = (e) => {
    setContent(e.target.value);
    if (error) setError('');
  };

  return (
    <div className="post-create">
      <div className="create-card">
        <div className="card-header">
          <h2>Создать пост</h2>
          <button 
            className="close-btn"
            onClick={handleCancel}
            disabled={loading}
            type="button"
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
            <span className="author-name">Пользователь</span>
          </div>
          
          <textarea
            value={content}
            onChange={handleChange}
            placeholder="Что у вас нового?"
            className="content-input"
            disabled={loading}
            rows={4}
          />
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="publish-btn"
              disabled={!content.trim() || loading}
            >
              {loading ? 'Публикация...' : 'Опубликовать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostCreate;