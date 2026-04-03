import { useState, useEffect } from 'react'
import { getPosts, addComment } from './services/api'
import OrcaHeader from './components/OrcaHeader'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [expandedPostId, setExpandedPostId] = useState(null)
  const [commentName, setCommentName] = useState('')
  const [commentBody, setCommentBody] = useState('')

  useEffect(() => {
    getPosts().then(res => setPosts(res.data))
  }, [])

  const handleAddComment = async (postId) => {
    if (!commentBody.trim()) return
    await addComment(postId, commentBody, commentName || null)
    setCommentName('')
    setCommentBody('')
    const updated = await getPosts()
    setPosts(updated.data)
  }

  const togglePost = (postId) => {
    setExpandedPostId(expandedPostId === postId ? null : postId)
  }

  return (
    <div className="container">
      <OrcaHeader />
      
      {posts.length === 0 ? (
        <div className="empty-state">
          <p>No posts yet. Check back soon!</p>
        </div>
      ) : (
        posts.map((post, index) => (
          <div 
            key={post.id} 
            className="post-card"
            style={{ '--delay': index }}
          >
            <h2 
              onClick={() => togglePost(post.id)}
              style={{ 
                color: 'rgba(255,255,255,0.85)', 
                marginBottom: '0.5rem', 
                fontSize: '1.5rem',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = 'rgba(255,255,255,1)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.85)'}
            >
              📖 {post.title}
            </h2>
            <div className="post-meta">
              ✍️ {post.author.username} · 📅 {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            
            {expandedPostId === post.id && (
              <>
                <div className="post-body">{post.body}</div>
                
                <div className="comments-section">
                  <div className="comments-title">
                    💬 Comments ({post.comments.length})
                  </div>
                  
                  {post.comments.map(comment => (
                    <div key={comment.id} className="comment">
                      <div className="comment-header">
                        <span className="comment-author">👤 {comment.name || 'Anonymous'}</span>
                        <span className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="comment-body">{comment.body}</div>
                    </div>
                  ))}
                  
                  <div className="comment-form">
                    <input
                      type="text"
                      placeholder="Your name (optional)"
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                    />
                    <textarea
                      placeholder="Write a comment..."
                      rows="3"
                      value={commentBody}
                      onChange={(e) => setCommentBody(e.target.value)}
                    />
                    <button onClick={() => handleAddComment(post.id)}>Post Comment</button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default App
