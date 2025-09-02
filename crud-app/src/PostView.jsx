import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PostView.css';

const PostView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:7070/posts/${id}`);
      
      if (!response.ok) {
        throw new Error('Post not found');
      }
      
      const data = await response.json();
      setPost(data);
      setEditContent(data.content);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      const response = await fetch(`http://localhost:7070/posts/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete post');
      }

      navigate('/');
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post');
    }
  };

  const handleSaveEdit = async () => {
    if (!editContent.trim()) return;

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
        throw new Error('Failed to update post');
      }

      const updatedPost = await response.json();
      setPost(updatedPost);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating post:', error);
      alert('Failed to update post');
    }
  };

  const handleCancelEdit = () => {
    setEditContent(post.content);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!post) return <div className="error">Post not found</div>;

  return (
    <div className="post-view">
      <div className="view-card">
        <div className="card-header">
          <h2>{isEditing ? 'Edit Post' : 'Post'}</h2>
          <button 
            className="close-btn"
            onClick={() => navigate('/')}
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
            <span className="author-name">User</span>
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
            />
            <div className="edit-actions">
              <button 
                onClick={handleSaveEdit}
                className="save-btn"
                disabled={!editContent.trim()}
              >
                Сохранить
              </button>
              <button 
                onClick={handleCancelEdit}
                className="cancel-btn"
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
              >
                Редактировать
              </button>
              <button 
                onClick={handleDelete}
                className="delete-btn"
              >
                Удалить
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostView;