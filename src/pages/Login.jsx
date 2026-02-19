import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            if (!email || !password) {
                throw new Error('Please fill in all fields');
            }

            await login(email, password);
            // Simulate network request?
            setTimeout(() => navigate('/'), 1000);
        } catch (err) {
            setError(err.message);
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-form">
                <h2 className="auth-title">Sign In</h2>
                {error && <div style={{ color: '#e50914', marginBottom: '20px', background: '#333', padding: '10px' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Email or phone number"
                            className="auth-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <input
                            type="password"
                            placeholder="Password"
                            className="auth-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="auth-button" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin text-white" /> : 'Sign In'}
                    </button>
                </form>
                <div className="auth-footer">
                    New to Movie Hub? <Link to="/signup" className="auth-link">Sign up now</Link>.
                </div>
            </div>
        </div>
    );
};

export default Login;
