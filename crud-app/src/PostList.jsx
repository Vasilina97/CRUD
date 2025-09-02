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
      const response = await fetch('http://localhost:7070/posts');
      
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="post-list">
      <div className="header">
        <h1>Posts</h1>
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
                <span className="author-name">User</span>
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
          <p>No posts yet. Create the first one!</p>
        </div>
      )}
    </div>
  );
};

export default PostList;