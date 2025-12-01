const db = require('../config/db');

// Get all authors
const selectAllAuthors = async () => {
  const [result] = await db.query(`
    SELECT id, name, email, image
    FROM authors
    ORDER BY id DESC
  `);

  return result;
};

// Get one author by id
const selectAuthorById = async (authorId) => {
  const [result] = await db.query(
    `
      SELECT id, name, email, image
      FROM authors
      WHERE id = ?
    `,
    [authorId]
  );

  if (result.length === 0) return null;
  return result[0];
};

// Insert new author
const insertAuthor = async (name, email, image) => {
  const [result] = await db.query(
    `
      INSERT INTO authors (name, email, image)
      VALUES (?, ?, ?)
    `,
    [name, email, image || null]
  );

  return result.insertId;
};

// Update author
const updateAuthor = async (authorId, name, email, image) => {
  const [result] = await db.query(
    `
      UPDATE authors
      SET name = ?, email = ?, image = ?
      WHERE id = ?
    `,
    [name, email, image || null, authorId]
  );

  return result.affectedRows;
};

// Delete author
const deleteAuthorById = async (authorId) => {
  const [result] = await db.query(
    `
      DELETE FROM authors
      WHERE id = ?
    `,
    [authorId]
  );

  return result.affectedRows;
};

module.exports = {
  selectAllAuthors,
  selectAuthorById,
  insertAuthor,
  updateAuthor,
  deleteAuthorById
};
