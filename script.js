let moviesData = [];

async function loadMoviesData() {
    try {
        const response = await fetch('movies.csv');
        const data = await response.text();
        const rows = data.split('\n');
        
        // Skip header row and parse data
        for(let i = 1; i < rows.length; i++) {
            if(rows[i].trim() === '') continue;
            
            const [id, title, genres] = rows[i].split(',');
            const year = extractYear(title);
            moviesData.push({
                id: parseInt(id),
                title: title.replace(/"/g, ''),
                year: year,
                genres: genres.split('|')
            });
        }
    } catch(error) {
        console.error('Error loading movies data:', error);
    }
}

function extractYear(title) {
    const match = title.match(/\((\d{4})\)/);
    return match ? parseInt(match[1]) : null;
}

function findMovies() {
    const selectedGenres = Array.from(document.getElementById('genres').selectedOptions)
        .map(option => option.value);
    const searchText = document.getElementById('movieSearch').value.toLowerCase();
    const yearStart = parseInt(document.getElementById('yearStart').value) || 0;
    const yearEnd = parseInt(document.getElementById('yearEnd').value) || 9999;

    // Find matching movies
    const matchingMovies = moviesData.filter(movie => {
        const matchesGenres = selectedGenres.length === 0 || 
            selectedGenres.every(genre => movie.genres.includes(genre));
        const matchesSearch = !searchText || 
            movie.title.toLowerCase().includes(searchText);
        const matchesYear = (!yearStart || movie.year >= yearStart) && 
                          (!yearEnd || movie.year <= yearEnd);
        
        return matchesGenres && matchesSearch && matchesYear;
    });

    // Find recommendations
    const recommendations = moviesData.filter(movie => 
        !matchingMovies.includes(movie) && 
        selectedGenres.some(genre => movie.genres.includes(genre)) &&
        (!yearStart || movie.year >= yearStart) && 
        (!yearEnd || movie.year <= yearEnd)
    ).slice(0, 5);

    displayResults(matchingMovies, recommendations);
}

function displayResults(movies, recommendations) {
    const resultsDiv = document.getElementById('movieResults');
    const recommendationsDiv = document.getElementById('recommendations');
    
    // Display matching movies
    resultsDiv.innerHTML = movies.length ? 
        movies.map(movie => createMovieCard(movie)).join('') :
        '<p class="no-results">No movies found matching your criteria.</p>';
    
    // Display recommendations
    recommendationsDiv.innerHTML = recommendations.map(movie => createMovieCard(movie)).join('');
}

function createMovieCard(movie) {
    return `
        <div class="movie-card">
            <div class="movie-title">${movie.title}</div>
            <div class="movie-year">${movie.year}</div>
            <div class="movie-genres">${movie.genres.join(', ')}</div>
        </div>
    `;
}

// Load movies data when page loads
window.addEventListener('load', loadMoviesData);