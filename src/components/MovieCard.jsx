import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.imdbID}`} className="movie-card">
            <div className="movie-poster-wrapper" style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', height: '300px' }}>
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                    alt={movie.Title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                    className="movie-poster"
                />
                <div className="movie-overlay" style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
                    padding: '10px',
                    opacity: 0,
                    transition: 'opacity 0.3s'
                }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 'bold' }}>{movie.Title}</h3>
                    <p style={{ fontSize: '12px', color: '#ccc' }}>{movie.Year} • {movie.Type}</p>
                </div>
            </div>
            <style>{`
        .movie-card:hover .movie-poster {
          transform: scale(1.05);
        }
        .movie-card:hover .movie-overlay {
          opacity: 1;
        }
      `}</style>
        </Link>
    );
};

export default MovieCard;
