import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' }
})

export const getPosts = () => api.get('/posts')
export const getPost = (id) => api.get(`/posts/${id}`)
export const addComment = (postId, body, name) => 
  api.post(`/posts/${postId}/comments`, { body, name })

export default api
