const router = require('express').Router();

const authorsRoutes = require('./api/authors.routes');
const postsRoutes = require('./api/posts.routes');


// Routes
router.use('/authors', authorsRoutes);
router.use('/posts', postsRoutes);

module.exports = router;
