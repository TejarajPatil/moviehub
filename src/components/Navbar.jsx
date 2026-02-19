import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onSearch }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchQuery);
        }
        // If not on home page, maybe navigate there with query?
        // For now, simple implementation.
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <Link to="/" className="logo">
                <span style={{ color: '#E50914' }}>MOVIE HUB</span>
            </Link>

            {currentUser && (
                <div className="nav-links">
                    <form className="search-bar" onSubmit={handleSearch}>
                        <Search size={20} color="white" />
                        <input
                            type="text"
                            placeholder="Titles, people, genres"
                            className="search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>
                    <div className="user-menu" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: 'white', fontSize: '14px' }}>Welcome, {currentUser.name}</span>
                        <button onClick={handleLogout} title="Logout">
                            <LogOut size={20} color="white" />
                        </button>
                    </div>
                </div>
            )}

            {!currentUser && (
                <div className="nav-links">
                    <Link to="/login" className="btn btn-primary" style={{ padding: '5px 10px', fontSize: '14px' }}>Sign In</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
