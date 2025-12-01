const router = require('express').Router();
const postsController = require('../../controllers/posts.controller');

router.get('/author/:authorId', postsController.getPostsByAuthor);
router.get('/', postsController.getAllPosts);
router.get('/:postId', postsController.getPostById);
router.post('/', postsController.createPost);
router.put('/:postId', postsController.updatePost);
router.delete('/:postId', postsController.deletePost);

module.exports = router;
