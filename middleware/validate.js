// Middleware untuk validasi input movie
const validateMovie = (req, res, next) => {
    const { title, genre, director, release_year, rating, duration } = req.body;
    const errors = [];

    // Validasi field yang wajib diisi
    if (!title || title.trim() === '') {
        errors.push('Title is required');
    }

    if (!genre || genre.trim() === '') {
        errors.push('Genre is required');
    }

    if (!director || director.trim() === '') {
        errors.push('Director is required');
    }

    if (!release_year) {
        errors.push('Release year is required');
    } else if (typeof release_year !== 'number' || release_year < 1900 || release_year > new Date().getFullYear() + 5) {
        errors.push('Release year must be a valid year');
    }

    if (!rating) {
        errors.push('Rating is required');
    } else if (typeof rating !== 'number' || rating < 0 || rating > 10) {
        errors.push('Rating must be a number between 0 and 10');
    }

    if (!duration) {
        errors.push('Duration is required');
    } else if (typeof duration !== 'number' || duration <= 0) {
        errors.push('Duration must be a positive number (in minutes)');
    }

    // Jika ada error, kirim response
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors
        });
    }

    next();
};

module.exports = validateMovie;
