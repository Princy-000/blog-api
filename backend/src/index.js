const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const authRoutes = require('./routes/authRoutes')
const postRoutes = require('./routes/postRoutes')
const commentRoutes = require('./routes/commentRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// CORS for production (allow Vercel domains)
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  process.env.FRONTEND_BLOG_URL,
  process.env.FRONTEND_AUTHOR_URL
].filter(Boolean)

app.use(cors({
  origin: allowedOrigins
}))
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/posts', postRoutes)
app.use('/', commentRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Blog API is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
