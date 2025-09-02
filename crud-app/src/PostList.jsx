import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PostList.css';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('http://localhost:7070/posts');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('ru-RU');
  };

  if (loading) {
    return (
      <div className="post-list">
        <div className="loading">Загрузка постов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-list">
        <div className="error">Ошибка: {error}</div>
        <button onClick={fetchPosts} className="retry-btn">
          Попробовать снова
        </button>
      </div>
    );
  }

  return (
    <div className="post-list">
      <div className="header">
        <h1>Посты</h1>
        <Link to="/posts/new" className="create-btn">
          Создать пост
        </Link>
      </div>
      
      <div className="posts-grid">
        {posts.map(post => (
          <Link key={post.id} to={`/posts/${post.id}`} className="post-card">
            <div className="post-content">
              <p>{post.content}</p>
            </div>
            <div className="post-footer">
              <div className="post-author">
                <img 
                  src="https://via.placeholder.com/40" 
                  alt="Author" 
                  className="author-avatar"
                />
                <span className="author-name">Пользователь</span>
              </div>
              <span className="post-date">
                {formatDate(post.created)}
              </span>
            </div>
          </Link>
        ))}
      </div>
      
      {posts.length === 0 && (
        <div className="no-posts">
          <p>Пока нет постов. Создайте первый!</p>
        </div>
      )}
    </div>
  );
};

export default PostList;