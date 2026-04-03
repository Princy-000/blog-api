import { useState, useEffect } from 'react'
import { login, getPosts, createPost, deletePost, togglePublish, deleteComment } from './services/api'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [posts, setPosts] = useState([])
  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostBody, setNewPostBody] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (token) fetchPosts()
  }, [token])

  const fetchPosts = async () => {
    const res = await getPosts()
    setPosts(res.data)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await login(username, password)
      localStorage.setItem('token', res.data.token)
      setToken(res.data.token)
      alert('Login successful')
    } catch (err) {
      alert('Login failed')
    }
  }

  const handleCreatePost = async (e) => {
    e.preventDefault()
    if (!newPostTitle || !newPostBody) return alert('Title and body required')
    await createPost(newPostTitle, newPostBody)
    setNewPostTitle('')
    setNewPostBody('')
    fetchPosts()
  }

  const handleDeletePost = async (id) => {
    if (confirm('Delete this post?')) {
      await deletePost(id)
      fetchPosts()
    }
  }

  const handleTogglePublish = async (id) => {
    await togglePublish(id)
    fetchPosts()
  }

  const handleDeleteComment = async (id) => {
    if (confirm('Delete this comment?')) {
      await deleteComment(id)
      fetchPosts()
    }
  }

  if (!token) {
    return (
      <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px' }}>
        <h2>Author Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ display: 'block', width: '100%', margin: '10px 0', padding: '8px' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ display: 'block', width: '100%', margin: '10px 0', padding: '8px' }}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h1>Author Dashboard</h1>
      <button onClick={() => { localStorage.removeItem('token'); setToken(null) }}>Logout</button>
      
      <h2>Create New Post</h2>
      <form onSubmit={handleCreatePost}>
        <input
          type="text"
          placeholder="Post title"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
          style={{ display: 'block', width: '100%', margin: '10px 0', padding: '8px' }}
        />
        <textarea
          placeholder="Post body..."
          value={newPostBody}
          onChange={(e) => setNewPostBody(e.target.value)}
          style={{ display: 'block', width: '100%', height: '100px', margin: '10px 0', padding: '8px' }}
        />
        <button type="submit">Create Post</button>
      </form>

      <h2>All Posts</h2>
      {posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ddd', margin: '20px 0', padding: '20px', borderRadius: '8px' }}>
          <h3>{post.title}</h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>{post.body}</p>
          <small>Status: {post.published ? '✅ Published' : '❌ Unpublished'} | Created: {new Date(post.createdAt).toLocaleDateString()}</small>
          <div style={{ margin: '10px 0' }}>
            <button onClick={() => handleTogglePublish(post.id)}>
              {post.published ? 'Unpublish' : 'Publish'}
            </button>
            <button onClick={() => handleDeletePost(post.id)} style={{ marginLeft: '10px', background: 'red', color: 'white' }}>
              Delete Post
            </button>
          </div>
          
          <h4>Comments ({post.comments.length})</h4>
          {post.comments.map(comment => (
            <div key={comment.id} style={{ borderLeft: '3px solid #ccc', margin: '10px 0', paddingLeft: '10px' }}>
              <strong>{comment.name || 'Anonymous'}:</strong> {comment.body}
              <button onClick={() => handleDeleteComment(comment.id)} style={{ marginLeft: '10px', background: 'red', color: 'white', fontSize: '12px' }}>
                Delete
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default App
