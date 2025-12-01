const AuthorsModel = require('../models/authors.model');

/**
 * GET /api/authors
 * Descripción: Obtiene el listado completo de autores almacenados en la base de datos.
 */
const getAllAuthors = async (req, res) => {
  try {
    const authors = await AuthorsModel.selectAllAuthors();
    res.json(authors);
  } catch (error) {
    console.error('Error in getAllAuthors:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * GET /api/authors/:authorId
 * Descripción: Devuelve los datos de un autor concreto a partir de su identificador.
 */
const getAuthorById = async (req, res) => {
  try {
    const { authorId } = req.params;

    const author = await AuthorsModel.selectAuthorById(authorId);

    if (!author) {
      return res.status(404).json({ message: 'Author not found' });
    }

    res.json(author);
  } catch (error) {
    console.error('Error in getAuthorById:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * POST /api/authors
 * Descripción: Crea un nuevo autor en el sistema utilizando los datos enviados desde el cliente.
 */
const createAuthor = async (req, res) => {
  try {
    const { name, email, image } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }

    const insertId = await AuthorsModel.insertAuthor(name, email, image);

    const newAuthor = await AuthorsModel.selectAuthorById(insertId);

    return res.status(201).json(newAuthor);
  } catch (error) {
    console.error('Error in createAuthor:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * PUT /api/authors/:authorId
 * Descripción: Actualiza los datos de un autor existente utilizando la información enviada en la petición.
 */
const updateAuthor = async (req, res) => {
  try {
    const { authorId } = req.params;
    const { name, email, image } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }

    const affectedRows = await AuthorsModel.updateAuthor(authorId, name, email, image);

    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Author not found' });
    }

    const updatedAuthor = await AuthorsModel.selectAuthorById(authorId);
    return res.status(200).json(updatedAuthor);
  } catch (error) {
    console.error('Error in updateAuthor:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * DELETE /api/authors/:authorId
 * Descripción: Elimina un autor de la base de datos utilizando su identificador único.
 */
const deleteAuthor = async (req, res) => {
  try {
    const { authorId } = req.params;

    const affectedRows = await AuthorsModel.deleteAuthorById(authorId);

    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Author not found' });
    }

    return res.status(200).json({ message: 'Author deleted successfully' });
  } catch (error) {
    console.error('Error in deleteAuthor:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};
