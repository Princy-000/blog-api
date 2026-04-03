const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const getAllPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      include: { author: { select: { username: true } }, comments: true },
      orderBy: { createdAt: 'desc' }
    })
    res.json(posts)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const getAllPostsAdmin = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: { select: { username: true } }, comments: true },
      orderBy: { createdAt: 'desc' }
    })
    res.json(posts)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const getPostById = async (req, res) => {
  try {
    const { id } = req.params
    const post = await prisma.post.findUnique({
      where: { id: parseInt(id) },
      include: { author: { select: { username: true } }, comments: { orderBy: { createdAt: 'desc' } } }
    })
    if (!post) return res.status(404).json({ error: 'Post not found' })
    if (!post.published && req.user?.role !== 'AUTHOR') {
      return res.status(403).json({ error: 'Access denied' })
    }
    res.json(post)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const createPost = async (req, res) => {
  try {
    const { title, body } = req.body
    if (!title || !body) return res.status(400).json({ error: 'Title and body are required' })
    const post = await prisma.post.create({
      data: { title, body, authorId: req.user.id }
    })
    res.status(201).json(post)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const updatePost = async (req, res) => {
  try {
    const { id } = req.params
    const { title, body, published } = req.body
    const post = await prisma.post.update({
      where: { id: parseInt(id) },
      data: { title, body, published }
    })
    res.json(post)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const deletePost = async (req, res) => {
  try {
    const { id } = req.params
    await prisma.comment.deleteMany({ where: { postId: parseInt(id) } })
    await prisma.post.delete({ where: { id: parseInt(id) } })
    res.json({ message: 'Post deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const togglePublish = async (req, res) => {
  try {
    const { id } = req.params
    const post = await prisma.post.findUnique({ where: { id: parseInt(id) } })
    if (!post) return res.status(404).json({ error: 'Post not found' })
    const updated = await prisma.post.update({
      where: { id: parseInt(id) },
      data: { published: !post.published }
    })
    res.json(updated)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = { getAllPosts, getAllPostsAdmin, getPostById, createPost, updatePost, deletePost, togglePublish }
