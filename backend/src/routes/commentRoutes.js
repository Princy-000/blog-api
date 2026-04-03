const express = require('express')
const { addComment, deleteComment } = require('../controllers/commentController')
const { authenticateToken, authorizeAuthor } = require('../middleware/auth')

const router = express.Router()

router.post('/posts/:id/comments', addComment)
router.delete('/comments/:id', authenticateToken, authorizeAuthor, deleteComment)

module.exports = router
