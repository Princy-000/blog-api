import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const login = (username, password) => api.post('/auth/login', { username, password })
export const getPosts = () => api.get('/posts/admin')
export const createPost = (title, body) => api.post('/posts', { title, body })
export const deletePost = (id) => api.delete(`/posts/${id}`)
export const togglePublish = (id) => api.patch(`/posts/${id}/publish`)
export const deleteComment = (id) => api.delete(`/comments/${id}`)

export default api
