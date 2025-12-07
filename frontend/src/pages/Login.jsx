import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(email, password);

        if (result.success) {
            navigate('/');
        } else {
            setError(result.error || 'Login failed');
        }

        setLoading(false);
    };

    const handleDemoLogin = async () => {
        setEmail('demo@streamsavvy.com');
        setPassword('demo123');
        setError('');
        setLoading(true);

        const result = await login('demo@streamsavvy.com', 'demo123');

        if (result.success) {
            navigate('/');
        } else {
            setError(result.error || 'Login failed');
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="max-w-md w-full">
                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="text-red-600 text-5xl font-bold mb-2">StreamSavvy</h1>
                    <p className="text-gray-400">Your ultimate streaming destination</p>
                </div>

                {/* Login Form */}
                <div className="bg-gray-900 bg-opacity-80 p-8 rounded-lg">
                    <h2 className="text-white text-2xl font-bold mb-6">Sign In</h2>

                    {error && (
                        <div className="bg-red-600 bg-opacity-20 border border-red-600 text-red-400 px-4 py-3 rounded mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-red-600"
                                required
                            />
                        </div>

                        <div>
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-red-600"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded transition disabled:opacity-50"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-4">
                        <button
                            onClick={handleDemoLogin}
                            disabled={loading}
                            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded transition disabled:opacity-50"
                        >
                            Try Demo Account
                        </button>
                    </div>

                    <div className="mt-6 text-center">
                        <p className="text-gray-400">
                            New to StreamSavvy?{' '}
                            <Link to="/register" className="text-red-600 hover:underline">
                                Sign up now
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-4 text-center text-gray-500 text-sm">
                    <p>Demo credentials: demo@streamsavvy.com / demo123</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
