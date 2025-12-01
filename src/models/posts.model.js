const db = require('../config/db');

// Get all posts with author data
const selectAllPostsWithAuthor = async () => {
  const [result] = await db.query(
    `
      SELECT 
        p.id,
        p.title,
        p.description,
        p.createdAt,
        p.category,
        a.id AS authorId,
        a.name AS authorName,
        a.email AS authorEmail,
        a.image AS authorImage
      FROM posts p
      JOIN authors a ON p.authorId = a.id
      ORDER BY p.createdAt DESC
    `
  );

  return result;
};

// Get one post by id with author data
const selectPostById = async (postId) => {
  const [result] = await db.query(
    `
      SELECT 
        p.id,
        p.title,
        p.description,
        p.createdAt,
        p.category,
        a.id AS authorId,
        a.name AS authorName,
        a.email AS authorEmail,
        a.image AS authorImage
      FROM posts p
      JOIN authors a ON p.authorId = a.id
      WHERE p.id = ?
    `,
    [postId]
  );

  if (result.length === 0) return null;
  return result[0];
};

// Get posts by author id
const selectPostsByAuthor = async (authorId) => {
  const [result] = await db.query(
    `
      SELECT 
        p.id,
        p.title,
        p.description,
        p.createdAt,
        p.category,
        a.id AS authorId,
        a.name AS authorName,
        a.email AS authorEmail,
        a.image AS authorImage
      FROM posts p
      JOIN authors a ON p.authorId = a.id
      WHERE a.id = ?
      ORDER BY p.createdAt DESC
    `,
    [authorId]
  );

  return result;
};

// Insert new post
const insertPost = async (title, description, category, authorId) => {
  const [result] = await db.query(
    `
      INSERT INTO posts (title, description, category, authorId)
      VALUES (?, ?, ?, ?)
    `,
    [title, description, category || null, authorId]
  );

  return result.insertId;
};

// Update post
const updatePost = async (postId, title, description, category, authorId) => {
  const [result] = await db.query(
    `
      UPDATE posts
      SET title = ?, description = ?, category = ?, authorId = ?
      WHERE id = ?
    `,
    [title, description, category || null, authorId, postId]
  );

  return result.affectedRows;
};

// Delete post
const deletePostById = async (postId) => {
  const [result] = await db.query(
    `
      DELETE FROM posts
      WHERE id = ?
    `,
    [postId]
  );

  return result.affectedRows;
};

module.exports = {
  selectAllPostsWithAuthor,
  selectPostById,
  selectPostsByAuthor,
  insertPost,
  updatePost,
  deletePostById
};
