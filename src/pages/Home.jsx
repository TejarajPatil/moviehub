import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies, getMovieDetails } from '../services/omdbService';
import MovieCard from '../components/MovieCard';
import Navbar from '../components/Navbar';
import { Play, Info, Loader2 } from 'lucide-react';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [heroMovie, setHeroMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get('s');
    const searchQuery = query || 'Batman'; // Default search

    // SEO: Update Title
    useEffect(() => {
        document.title = query ? `Results for "${query}" - Movie Hub` : 'Movie Hub - Stream your favourites';
    }, [query]);

    useEffect(() => {
        const fetchHero = async () => {
            try {
                const movie = await getMovieDetails('tt0468569'); // The Dark Knight
                setHeroMovie(movie);
            } catch (err) {
                console.error("Failed to fetch hero movie");
            }
        };
        if (!query) {
            fetchHero();
        }
    }, [query]); // Re-fetch hero if query cleared? Or just once.

    useEffect(() => {
        const fetchMoviesData = async () => {
            setLoading(true);
            setError(null);
            try {
                const results = await searchMovies(searchQuery);
                setMovies(results || []);
            } catch (err) {
                setError("No movies found.");
                setMovies([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMoviesData();
    }, [searchQuery]);

    const handleSearch = (q) => {
        if (q) {
            setSearchParams({ s: q });
        } else {
            setSearchParams({});
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#141414', color: 'white' }}>
            <Navbar onSearch={handleSearch} />

            {/* Hero Section - Only show if no search query */}
            {!query && heroMovie && (
                <div className="hero" style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0), #141414), url(${heroMovie.Poster})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center top'
                }}>
                    <div className="hero-content">
                        <h1 className="hero-title">{heroMovie.Title}</h1>
                        <p className="hero-description">{heroMovie.Plot}</p>
                        <div className="hero-buttons">
                            <button className="btn btn-primary"><Play size={20} fill="black" /> Play</button>
                            <button className="btn btn-secondary"><Info size={20} /> More Info</button>
                        </div>
                    </div>
                </div>
            )}

            <div style={{ marginTop: query ? '20px' : '-50px', position: 'relative', zIndex: 10 }}>
                <h2 style={{ padding: '0 4%', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '15px' }}>
                    {query ? `Results for "${query}"` : 'Trending Now'}
                </h2>

                {loading ? (
                    <div className="loading-spinner">
                        <Loader2 className="animate-spin" size={48} />
                    </div>
                ) : error ? (
                    <div style={{ padding: '0 4%', fontSize: '1.2rem', color: '#e50914' }}>{error}</div>
                ) : (
                    <div className="movie-grid">
                        {movies.map((movie) => (
                            <MovieCard key={movie.imdbID} movie={movie} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
