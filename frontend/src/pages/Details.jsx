import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { moviesAPI, showsAPI } from '../services/api';
import { useWatchlist } from '../context/WatchlistContext';

const Details = () => {
    const { type, id } = useParams();
    const navigate = useNavigate();
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

    useEffect(() => {
        loadContent();
    }, [type, id]);

    const loadContent = async () => {
        try {
            const api = type === 'movie' ? moviesAPI : showsAPI;
            const data = await api.getById(parseInt(id));
            setContent(data);
        } catch (error) {
            console.error('Failed to load content:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleWatchlistToggle = async () => {
        try {
            console.log('Toggling watchlist for content:', content.id, 'Type:', typeof content.id);
            console.log('Current watchlist state:', isInWatchlist(content.id));

            if (isInWatchlist(content.id)) {
                console.log('Removing from watchlist...');
                const result = await removeFromWatchlist(content.id);
                console.log('Remove result:', result);
                if (result.success) {
                    alert('✓ Removed from My List');
                } else {
                    alert('❌ Failed to remove: ' + (result.error || 'Unknown error'));
                }
            } else {
                console.log('Adding to watchlist...');
                const result = await addToWatchlist(content.id);
                console.log('Add result:', result);
                if (result.success) {
                    alert('✓ Added to My List');
                } else {
                    alert('❌ Failed to add: ' + (result.error || 'Unknown error'));
                }
            }
        } catch (error) {
            console.error('Watchlist toggle error:', error);
            alert('❌ Error: ' + error.message);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    if (!content) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white text-xl">Content not found</div>
            </div>
        );
    }

    const inWatchlist = isInWatchlist(content.id);

    return (
        <div className="min-h-screen bg-black">
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[70vh]">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${content.banner})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>

                <div className="relative h-full flex items-end px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto pb-16">
                    <div className="max-w-3xl">
                        <h1 className="text-white text-5xl sm:text-6xl font-bold mb-4">
                            {content.title}
                        </h1>

                        <div className="flex items-center space-x-4 mb-6 text-white">
                            <span className="text-lg font-semibold">⭐ {content.rating}</span>
                            <span>•</span>
                            <span>{content.year}</span>
                            <span>•</span>
                            <span>{content.duration || `${content.seasons} Seasons`}</span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {content.genre.map((g, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-gray-800 text-white rounded-full text-sm"
                                >
                                    {g}
                                </span>
                            ))}
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={handleWatchlistToggle}
                                className={`font-bold px-8 py-3 rounded transition ${inWatchlist
                                    ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                    : 'bg-red-600 hover:bg-red-700 text-white'
                                    }`}
                            >
                                {inWatchlist ? '✓ In My List' : '+ Add to My List'}
                            </button>
                            <button
                                onClick={() => navigate(-1)}
                                className="bg-gray-500 bg-opacity-70 hover:bg-opacity-50 text-white font-bold px-8 py-3 rounded transition"
                            >
                                ← Back
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Details Section */}
            <div className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto py-16">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <h2 className="text-white text-2xl font-bold mb-4">Overview</h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                            {content.description}
                        </p>

                        <div className="space-y-4">
                            <div>
                                <span className="text-gray-400">Director/Creator: </span>
                                <span className="text-white">{content.director || content.creator}</span>
                            </div>
                            <div>
                                <span className="text-gray-400">Cast: </span>
                                <span className="text-white">{content.cast.join(', ')}</span>
                            </div>
                            {content.episodes && (
                                <div>
                                    <span className="text-gray-400">Episodes: </span>
                                    <span className="text-white">{content.episodes}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <img
                            src={content.thumbnail}
                            alt={content.title}
                            className="w-full rounded-lg shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Details;
