-- Create database
CREATE DATABASE IF NOT EXISTS movies_db;
USE movies_db;

-- Create movies table
CREATE TABLE IF NOT EXISTS movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  genre VARCHAR(100) NOT NULL,
  director VARCHAR(255) NOT NULL,
  release_year INT NOT NULL,
  rating DECIMAL(3,1) NOT NULL,
  duration INT NOT NULL COMMENT 'Duration in minutes',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO movies (title, genre, director, release_year, rating, duration) VALUES
('The Shawshank Redemption', 'Drama', 'Frank Darabont', 1994, 9.3, 142),
('The Godfather', 'Crime', 'Francis Ford Coppola', 1972, 9.2, 175),
('The Dark Knight', 'Action', 'Christopher Nolan', 2008, 9.0, 152),
('Pulp Fiction', 'Crime', 'Quentin Tarantino', 1994, 8.9, 154),
('Forrest Gump', 'Drama', 'Robert Zemeckis', 1994, 8.8, 142),
('Inception', 'Sci-Fi', 'Christopher Nolan', 2010, 8.8, 148),
('The Matrix', 'Sci-Fi', 'Lana Wachowski, Lilly Wachowski', 1999, 8.7, 136),
('Interstellar', 'Sci-Fi', 'Christopher Nolan', 2014, 8.6, 169),
('The Lord of the Rings: The Return of the King', 'Fantasy', 'Peter Jackson', 2003, 8.9, 201),
('Parasite', 'Thriller', 'Bong Joon-ho', 2019, 8.6, 132);

-- Show all movies
SELECT * FROM movies;
