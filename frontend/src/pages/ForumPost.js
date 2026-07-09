import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { forumAPI } from '../services/api';
import './ForumPost.css';

function ForumPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [replyContent, setReplyContent] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await forumAPI.getPost(id);
      setPost(response.data.post);
      setReplies(response.data.replies);
      setLoading(false);
    } catch (err) {
      setError('Yazı yüklenemedi');
      setLoading(false);
    }
  };

  const handleSubmitReply = async (e) => {
    e.preventDefault();
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      await forumAPI.addReply(id, { content: replyContent });
      setReplyContent('');
      fetchPost();
    } catch (err) {
      setError('Cevap eklenemedi');
    }
  };

  const handleDeleteReply = async (replyId) => {
    if (window.confirm('Cevabı silmek istediğinize emin misiniz?')) {
      try {
        await forumAPI.deleteReply(replyId);
        fetchPost();
      } catch (err) {
        setError('Cevap silinemedi');
      }
    }
  };

  if (loading) return <div className="container"><p>Yükleniyor...</p></div>;
  if (!post) return <div className="container"><p>Yazı bulunamadı</p></div>;

  return (
    <div className="container">
      <button className="button button-secondary" onClick={() => navigate('/forum')}>
        ← Foruma Dön
      </button>

      {error && <div className="error-message">{error}</div>}

      <div className="card post-detail">
        <div className="post-detail-header">
          <h1>{post.title}</h1>
          <span className="category-badge">{post.category}</span>
        </div>
        <div className="post-detail-meta">
          <span>👤 {post.full_name || post.username}</span>
          <span>📅 {new Date(post.created_at).toLocaleDateString('tr-TR')}</span>
          <span>👁️ {post.views} Görüntüleme</span>
        </div>
        <div className="post-detail-content">
          {post.content}
        </div>
      </div>

      <div className="replies-section">
        <h2>Cevaplar ({replies.length})</h2>

        {token && (
          <div className="card reply-form">
            <h3>Cevap Yazın</h3>
            <form onSubmit={handleSubmitReply}>
              <textarea
                className="input-field"
                placeholder="Cevabınızı yazın..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows="4"
                required
              />
              <button type="submit" className="button button-primary">Cevap Ver</button>
            </form>
          </div>
        )}

        {!token && (
          <div className="card">
            <p>Cevap vermek için <button className="link-button" onClick={() => navigate('/login')}>giriş yapın</button></p>
          </div>
        )}

        {replies.length === 0 ? (
          <p>Henüz cevap yok. İlk cevabı sen yaz!</p>
        ) : (
          replies.map((reply) => (
            <div key={reply.id} className="card reply">
              <div className="reply-header">
                <strong>{reply.full_name || reply.username}</strong>
                <span className="reply-date">
                  {new Date(reply.created_at).toLocaleDateString('tr-TR')}
                </span>
                {token && reply.user_id === JSON.parse(localStorage.getItem('user') || '{}').id && (
                  <button
                    className="button button-secondary delete-btn"
                    onClick={() => handleDeleteReply(reply.id)}
                  >
                    Sil
                  </button>
                )}
              </div>
              <p>{reply.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ForumPost;
