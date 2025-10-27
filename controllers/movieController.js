const Movie = require('../models/movieModel');

class MovieController {
    // GET /movies - Get all movies
    static async getAllMovies(req, res, next) {
        try {
            const movies = await Movie.getAll();
            res.status(200).json({
                success: true,
                message: 'Movies retrieved successfully',
                data: movies
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /movies/:id - Get movie by ID
    static async getMovieById(req, res, next) {
        try {
            const { id } = req.params;
            const movie = await Movie.getById(id);

            if (!movie) {
                return res.status(404).json({
                    success: false,
                    message: 'Movie not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Movie retrieved successfully',
                data: movie
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /movies - Create new movie
    static async createMovie(req, res, next) {
        try {
            const movieData = req.body;
            const movieId = await Movie.create(movieData);

            const newMovie = await Movie.getById(movieId);

            res.status(201).json({
                success: true,
                message: 'Movie created successfully',
                data: newMovie
            });
        } catch (error) {
            next(error);
        }
    }

    // PUT /movies/:id - Update movie
    static async updateMovie(req, res, next) {
        try {
            const { id } = req.params;
            const movieData = req.body;

            // Check if movie exists
            const existingMovie = await Movie.getById(id);
            if (!existingMovie) {
                return res.status(404).json({
                    success: false,
                    message: 'Movie not found'
                });
            }

            const affectedRows = await Movie.update(id, movieData);

            if (affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Movie not found'
                });
            }

            const updatedMovie = await Movie.getById(id);

            res.status(200).json({
                success: true,
                message: 'Movie updated successfully',
                data: updatedMovie
            });
        } catch (error) {
            next(error);
        }
    }

    // DELETE /movies/:id - Delete movie
    static async deleteMovie(req, res, next) {
        try {
            const { id } = req.params;

            // Check if movie exists
            const existingMovie = await Movie.getById(id);
            if (!existingMovie) {
                return res.status(404).json({
                    success: false,
                    message: 'Movie not found'
                });
            }

            const affectedRows = await Movie.delete(id);

            if (affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Movie not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Movie deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /movies/search?title=keyword - Search movies by title
    static async searchMovies(req, res, next) {
        try {
            const { title } = req.query;

            if (!title) {
                return res.status(400).json({
                    success: false,
                    message: 'Title query parameter is required'
                });
            }

            const movies = await Movie.searchByTitle(title);

            res.status(200).json({
                success: true,
                message: 'Movies found',
                data: movies
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = MovieController;
