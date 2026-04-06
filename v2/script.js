// Movie data
const movies = [
    { id: 1, title: "Avengers: Endgame", genre: "Action", rating: 4.8 },
    { id: 2, title: "Interstellar", genre: "Sci-Fi", rating: 4.7 },
    { id: 3, title: "Inception", genre: "Thriller", rating: 4.6 },
    { id: 4, title: "The Dark Knight", genre: "Action", rating: 4.9 },
    { id: 5, title: "Pulp Fiction", genre: "Crime", rating: 4.5 },
    { id: 6, title: "The Matrix", genre: "Sci-Fi", rating: 4.7 },
    { id: 7, title: "Forrest Gump", genre: "Drama", rating: 4.6 },
    { id: 8, title: "The Shawshank Redemption", genre: "Drama", rating: 4.9 },
    { id: 9, title: "The Godfather", genre: "Crime", rating: 4.9 },
    { id: 10, title: "Fight Club", genre: "Thriller", rating: 4.4 },
    { id: 11, title: "Goodfellas", genre: "Crime", rating: 4.6 },
    { id: 12, title: "The Lord of the Rings: The Return of the King", genre: "Fantasy", rating: 4.8 },
    { id: 13, title: "Star Wars: Episode V - The Empire Strikes Back", genre: "Sci-Fi", rating: 4.7 },
    { id: 14, title: "The Silence of the Lambs", genre: "Thriller", rating: 4.5 },
    { id: 15, title: "Se7en", genre: "Thriller", rating: 4.4 }
];

// Current filtered movies
let filteredMovies = [...movies];

// Function to render movies
function renderMovies(moviesToRender) {
    const movieList = document.getElementById('movie-list');
    movieList.innerHTML = '';
    
    if (moviesToRender.length === 0) {
        movieList.innerHTML = '<div class="no-movies">No movies found matching your criteria.</div>';
        updateMovieCount(0);
        return;
    }
    
    moviesToRender.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        
        const stars = generateStars(movie.rating);
        
        movieCard.innerHTML = `
            <h3 class="movie-title">${movie.title}</h3>
            <span class="movie-genre">${movie.genre}</span>
            <div class="movie-rating">
                <span class="star">${stars}</span>
                <span>${movie.rating}/5.0</span>
            </div>
        `;
        
        movieList.appendChild(movieCard);
    });
    
    updateMovieCount(moviesToRender.length);
}

// Function to update movie count
function updateMovieCount(count) {
    const movieCount = document.getElementById('movie-count');
    movieCount.textContent = `Showing ${count} movie${count !== 1 ? 's' : ''}`;
}

// Function to generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    
    if (hasHalfStar && fullStars < 5) {
        stars += '☆';
    }
    
    return stars;
}

// Function to filter movies
function filterMovies() {
    const genreFilter = document.getElementById('genre-filter').value.toLowerCase();
    const ratingFilter = parseFloat(document.getElementById('rating-filter').value);
    
    filteredMovies = movies.filter(movie => {
        const genreMatch = genreFilter === 'all' || movie.genre.toLowerCase() === genreFilter;
        const ratingMatch = movie.rating >= ratingFilter;
        
        return genreMatch && ratingMatch;
    });
    
    renderMovies(filteredMovies);
}

// Function to reset filters
function resetFilters() {
    document.getElementById('genre-filter').value = 'all';
    document.getElementById('rating-filter').value = '0';
    filteredMovies = [...movies];
    renderMovies(filteredMovies);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners
    document.getElementById('genre-filter').addEventListener('change', filterMovies);
    document.getElementById('rating-filter').addEventListener('change', filterMovies);
    document.getElementById('reset-filters').addEventListener('click', resetFilters);
    
    // Initial render
    renderMovies(filteredMovies);
});
