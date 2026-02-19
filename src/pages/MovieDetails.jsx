import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails } from '../services/omdbService';
import Navbar from '../components/Navbar';
import { Loader2, ArrowLeft } from 'lucide-react';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await getMovieDetails(id);
                setMovie(data);
                if (data.Title) document.title = `${data.Title} - Movie Hub`;
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return (
        <div className="loading-spinner">
            <Loader2 className="animate-spin" size={48} color="#e50914" />
        </div>
    );

    if (error) return (
        <div style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}>
            <h2>Error: {error}</h2>
            <Link to="/" style={{ color: '#e50914' }}>Go Back</Link>
        </div>
    );

    return (
        <div className="movie-details-container" style={{
            backgroundImage: `url(${movie?.Poster !== 'N/A' ? movie.Poster : ''})`
        }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.85)', zIndex: 0 }}></div>

            <div style={{ position: 'relative', zIndex: 10 }}>
                <Navbar />

                <div style={{ padding: '0 4%' }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#ccc', marginBottom: '20px', fontSize: '1.2rem' }}>
                        <ArrowLeft size={24} /> Back
                    </Link>

                    <div className="details-content">
                        <img
                            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                            alt={movie.Title}
                            className="poster-large"
                        />

                        <div className="info-col">
                            <h1>{movie.Title}</h1>

                            <div className="meta-tags">
                                <span style={{ border: '1px solid #ccc', padding: '2px 5px', fontSize: '0.9rem' }}>{movie.Type.toUpperCase()}</span>
                                <span>{movie.Year}</span>
                                <span>{movie.Rated}</span>
                                <span>{movie.Runtime}</span>
                            </div>

                            <p className="plot">{movie.Plot}</p>

                            <div className="details-grid">
                                <div className="detail-item">
                                    <strong>Genre</strong> {movie.Genre}
                                </div>
                                <div className="detail-item">
                                    <strong>Director</strong> {movie.Director}
                                </div>
                                <div className="detail-item">
                                    <strong>Cast</strong> {movie.Actors}
                                </div>
                                <div className="detail-item">
                                    <strong>IMDB Rating</strong> ⭐ {movie.imdbRating}/10
                                </div>
                                <div className="detail-item">
                                    <strong>Released</strong> {movie.Released}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
