const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const addComment = async (req, res) => {
  try {
    const { id } = req.params
    const { body, name } = req.body
    if (!body) return res.status(400).json({ error: 'Comment body required' })
    
    const comment = await prisma.comment.create({
      data: {
        body,
        name: name || null,
        postId: parseInt(id),
        userId: req.user?.id || null
      }
    })
    res.status(201).json(comment)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params
    await prisma.comment.delete({ where: { id: parseInt(id) } })
    res.json({ message: 'Comment deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = { addComment, deleteComment }
