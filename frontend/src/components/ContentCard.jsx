import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';

const ContentCard = ({ content }) => {
    const navigate = useNavigate();
    const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
    const inWatchlist = isInWatchlist(content.id);

    const handleClick = () => {
        navigate(`/details/${content.type}/${content.id}`);
    };

    const handleWatchlistToggle = async (e) => {
        e.stopPropagation();
        if (inWatchlist) {
            await removeFromWatchlist(content.id);
        } else {
            await addToWatchlist(content.id);
        }
    };

    return (
        <div
            className="group relative cursor-pointer transition-all duration-300 hover:scale-105 hover:z-10"
            onClick={handleClick}
        >
            <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img
                    src={content.thumbnail}
                    alt={content.title}
                    className="w-full h-[300px] object-cover"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 w-full">
                        <h3 className="text-white font-bold text-lg mb-2 text-shadow">{content.title}</h3>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-sm text-gray-300">
                                <span>{content.year}</span>
                                <span>•</span>
                                <span>⭐ {content.rating}</span>
                            </div>
                            <button
                                onClick={handleWatchlistToggle}
                                className={`px-3 py-1 rounded text-sm font-medium transition shadow-md ${inWatchlist
                                    ? 'bg-red-600 hover:bg-red-700 text-white'
                                    : 'bg-white hover:bg-gray-200 text-black'
                                    }`}
                            >
                                {inWatchlist ? '✓ Added' : '+ Add'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContentCard;
