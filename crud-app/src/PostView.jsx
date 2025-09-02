import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Post.css';

const Post = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [operationLoading, setOperationLoading] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`http://localhost:7070/posts/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setPost(data);
      setEditContent(data.content);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить этот пост?')) {
      return;
    }

    setOperationLoading(true);
    
    try {
      const response = await fetch(`http://localhost:7070/posts/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      navigate('/');
    } catch (err) {
      setError('Ошибка при удалении: ' + err.message);
      console.error('Error deleting post:', err);
    } finally {
      setOperationLoading(false);
    }
  };

  const handleSaveEdit = async () => {
    if (!editContent.trim()) {
      setError('Поле не может быть пустым');
      return;
    }

    setOperationLoading(true);
    setError('');
    
    try {
      const response = await fetch(`http://localhost:7070/posts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: parseInt(id),
          content: editContent.trim()
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const updatedPost = await response.json();
      setPost(updatedPost);
      setIsEditing(false);
    } catch (err) {
      setError('Ошибка при сохранении: ' + err.message);
      console.error('Error updating post:', err);
    } finally {
      setOperationLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditContent(post.content);
    setIsEditing(false);
    setError('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('ru-RU');
  };

  if (loading) {
    return (
      <div className="post-view">
        <div className="loading">Загрузка поста...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-view">
        <div className="error">Ошибка: {error}</div>
        <button onClick={fetchPost} className="retry-btn">
          Попробовать снова
        </button>
        <button onClick={() => navigate('/')} className="back-btn">
          На главную
        </button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-view">
        <div className="error">Пост не найден</div>
        <button onClick={() => navigate('/')} className="back-btn">
          На главную
        </button>
      </div>
    );
  }

  return (
    <div className="post-view">
      <div className="view-card">
        <div className="card-header">
          <h2>{isEditing ? 'Редактировать пост' : 'Просмотр поста'}</h2>
          <button 
            className="close-btn"
            onClick={() => navigate('/')}
            disabled={operationLoading}
            type="button"
          >
            ×
          </button>
        </div>
        
        <div className="author-info">
          <img 
            src="https://via.placeholder.com/50" 
            alt="Author" 
            className="author-avatar"
          />
          <div className="author-details">
            <span className="author-name">Пользователь</span>
            <span className="post-date">{formatDate(post.created)}</span>
          </div>
        </div>

        {isEditing ? (
          <div className="edit-mode">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="edit-input"
              rows={4}
              disabled={operationLoading}
            />
            {error && <div className="error-message">{error}</div>}
            <div className="edit-actions">
              <button 
                onClick={handleSaveEdit}
                className="save-btn"
                disabled={!editContent.trim() || operationLoading}
              >
                {operationLoading ? 'Сохранение...' : 'Сохранить'}
              </button>
              <button 
                onClick={handleCancelEdit}
                className="cancel-btn"
                disabled={operationLoading}
              >
                ×
              </button>
            </div>
          </div>
        ) : (
          <div className="view-mode">
            <div className="post-content">
              <p>{post.content}</p>
            </div>
            <div className="view-actions">
              <button 
                onClick={() => setIsEditing(true)}
                className="edit-btn"
                disabled={operationLoading}
              >
                Редактировать
              </button>
              <button 
                onClick={handleDelete}
                className="delete-btn"
                disabled={operationLoading}
              >
                {operationLoading ? 'Удаление...' : 'Удалить'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Post;