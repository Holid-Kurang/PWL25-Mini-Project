const express = require('express');
const router = express.Router();
const MovieController = require('../controllers/movieController');
const validateMovie = require('../middleware/validate');

// GET /movies/search - Search movies (must be before /:id route)
router.get('/search', MovieController.searchMovies);

// GET /movies - Get all movies
router.get('/', MovieController.getAllMovies);

// GET /movies/:id - Get movie by ID
router.get('/:id', MovieController.getMovieById);

// POST /movies - Create new movie
router.post('/', validateMovie, MovieController.createMovie);

// PUT /movies/:id - Update movie
router.put('/:id', validateMovie, MovieController.updateMovie);

// DELETE /movies/:id - Delete movie
router.delete('/:id', MovieController.deleteMovie);

module.exports = router;
