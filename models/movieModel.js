const db = require('../config/database');

class Movie {
  // Get all movies
  static async getAll() {
    try {
      const [rows] = await db.query('SELECT * FROM movies ORDER BY created_at DESC');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get movie by ID
  static async getById(id) {
    try {
      const [rows] = await db.query('SELECT * FROM movies WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Create new movie
  static async create(movieData) {
    try {
      const { title, genre, director, release_year, rating, duration } = movieData;
      const [result] = await db.query(
        'INSERT INTO movies (title, genre, director, release_year, rating, duration, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())',
        [title, genre, director, release_year, rating, duration]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  // Update movie
  static async update(id, movieData) {
    try {
      const { title, genre, director, release_year, rating, duration } = movieData;
      const [result] = await db.query(
        'UPDATE movies SET title = ?, genre = ?, director = ?, release_year = ?, rating = ?, duration = ? WHERE id = ?',
        [title, genre, director, release_year, rating, duration, id]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }

  // Delete movie
  static async delete(id) {
    try {
      const [result] = await db.query('DELETE FROM movies WHERE id = ?', [id]);
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }

  // Search movies by title
  static async searchByTitle(title) {
    try {
      const [rows] = await db.query(
        'SELECT * FROM movies WHERE title LIKE ? ORDER BY created_at DESC',
        [`%${title}%`]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Movie;
