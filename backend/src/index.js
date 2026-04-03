const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const authRoutes = require('./routes/authRoutes')
const postRoutes = require('./routes/postRoutes')
const commentRoutes = require('./routes/commentRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174']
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
