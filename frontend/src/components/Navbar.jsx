import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-red-600 text-3xl font-bold">StreamSavvy</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-10">
                        <Link
                            to="/"
                            className="text-white font-semibold px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
                        >
                            Home
                        </Link>
                        <Link
                            to="/browse"
                            className="text-white font-semibold px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
                        >
                            Browse
                        </Link>
                        <Link
                            to="/watchlist"
                            className="text-white font-semibold px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
                        >
                            My List
                        </Link>
                    </div>

                    {/* User Menu */}
                    <div className="flex items-center space-x-4">
                        {user && (
                            <>
                                <span className="text-white font-semibold text-base hidden sm:block bg-gradient-to-r from-red-600 to-red-500 px-4 py-2 rounded-lg shadow-lg">
                                    👤 {user.name}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-red-500/50"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
