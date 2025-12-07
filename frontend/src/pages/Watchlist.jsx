import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ContentCard from '../components/ContentCard';
import { useWatchlist } from '../context/WatchlistContext';
import { moviesAPI, showsAPI } from '../services/api';

const Watchlist = () => {
    const { watchlist } = useWatchlist();
    const [content, setContent] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadWatchlistContent();
    }, [watchlist]);

    const loadWatchlistContent = async () => {
        if (watchlist.length === 0) {
            setContent([]);
            setLoading(false);
            return;
        }

        try {
            const [movies, shows] = await Promise.all([
                moviesAPI.getAll(),
                showsAPI.getAll(),
            ]);

            const allContent = [...movies, ...shows];
            const watchlistContent = allContent.filter(item =>
                watchlist.includes(item.id)
            );

            setContent(watchlistContent);
        } catch (error) {
            console.error('Failed to load watchlist content:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black">
            <Navbar />

            <div className="pt-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto pb-16">
                <h1 className="text-white text-4xl font-bold mb-8">My List</h1>

                {content.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-gray-400 text-xl mb-4">Your list is empty</p>
                        <p className="text-gray-500">
                            Add movies and shows to your list to watch them later
                        </p>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-400 mb-6">
                            {content.length} {content.length === 1 ? 'item' : 'items'} in your list
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {content.map((item) => (
                                <ContentCard key={item.id} content={item} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Watchlist;
