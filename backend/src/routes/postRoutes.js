const express = require('express')
const { getAllPosts, getAllPostsAdmin, getPostById, createPost, updatePost, deletePost, togglePublish } = require('../controllers/postController')
const { authenticateToken, authorizeAuthor } = require('../middleware/auth')

const router = express.Router()

router.get('/', getAllPosts)
router.get('/admin', authenticateToken, authorizeAuthor, getAllPostsAdmin)
router.get('/:id', authenticateToken, getPostById)
router.post('/', authenticateToken, authorizeAuthor, createPost)
router.put('/:id', authenticateToken, authorizeAuthor, updatePost)
router.delete('/:id', authenticateToken, authorizeAuthor, deletePost)
router.patch('/:id/publish', authenticateToken, authorizeAuthor, togglePublish)

module.exports = router
