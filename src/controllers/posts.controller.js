const PostsModel = require('../models/posts.model');

/**
 * GET /api/posts
 * Descripción: Recupera todos los posts junto con la información completa del autor que los creó.
 */
const getAllPosts = async (req, res) => {
  try {
    const posts = await PostsModel.selectAllPostsWithAuthor();
    res.json(posts);
  } catch (error) {
    console.error('Error in getAllPosts:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * GET /api/posts/:postId
 * Descripción: Obtiene un post concreto, incluyendo los datos del autor asociado.
 */
const getPostById = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await PostsModel.selectPostById(postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    console.error('Error in getPostById:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * GET /api/posts/author/:authorId
 * Descripción: Devuelve todos los posts creados por un autor específico.
 */
const getPostsByAuthor = async (req, res) => {
  try {
    const { authorId } = req.params;

    const posts = await PostsModel.selectPostsByAuthor(authorId);

    res.json(posts);
  } catch (error) {
    console.error('Error in getPostsByAuthor:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * POST /api/posts
 * Descripción: Crea un nuevo post asociado a un autor existente.
 */
const createPost = async (req, res) => {
  try {
    const { title, description, category, authorId } = req.body;

    if (!title || !description || !authorId) {
      return res
        .status(400)
        .json({ error: 'title, description and authorId are required' });
    }

    const insertId = await PostsModel.insertPost(title, description, category, authorId);

    const newPost = await PostsModel.selectPostById(insertId);

    return res.status(201).json(newPost);
  } catch (error) {
    console.error('Error in createPost:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * PUT /api/posts/:postId
 * Descripción: Actualiza los datos de un post determinado utilizando el contenido enviado en la petición.
 */
const updatePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { title, description, category, authorId } = req.body;

    if (!title || !description || !authorId) {
      return res
        .status(400)
        .json({ error: 'title, description and authorId are required' });
    }

    const affectedRows = await PostsModel.updatePost(
      postId,
      title,
      description,
      category,
      authorId
    );

    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const updatedPost = await PostsModel.selectPostById(postId);
    return res.status(200).json(updatedPost);
  } catch (error) {
    console.error('Error in updatePost:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * DELETE /api/posts/:postId
 * Descripción: Elimina un post concreto de la base de datos utilizando su identificador.
 */
const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;

    const affectedRows = await PostsModel.deletePostById(postId);

    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Post not found' });
    }

    return res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error in deletePost:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  getPostsByAuthor,
  createPost,
  updatePost,
  deletePost
};
