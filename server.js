const express = require('express');
const cors = require('cors');
require('dotenv').config();

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const movieRoutes = require('./routes/movieRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger); // Logger middleware

// Routes
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Movies API',
        endpoints: {
            'GET /movies': 'Get all movies',
            'GET /movies/:id': 'Get movie by ID',
            'GET /movies/search?title=keyword': 'Search movies by title',
            'POST /movies': 'Create new movie',
            'PUT /movies/:id': 'Update movie',
            'DELETE /movies/:id': 'Delete movie'
        }
    });
});

app.use('/movies', movieRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Error Handler Middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`✓ Server is running on port ${PORT}`);
    console.log(`✓ Access API at http://localhost:${PORT}`);
});

module.exports = app;
