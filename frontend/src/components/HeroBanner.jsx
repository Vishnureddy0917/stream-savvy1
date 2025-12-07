import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';

const HeroBanner = ({ content }) => {
    const navigate = useNavigate();
    const { isInWatchlist, addToWatchlist } = useWatchlist();

    if (!content) return null;

    const handlePlayClick = () => {
        navigate(`/details/${content.type}/${content.id}`);
    };

    const handleAddToList = async () => {
        if (!isInWatchlist(content.id)) {
            await addToWatchlist(content.id);
        }
    };

    return (
        <div className="relative h-[80vh] w-full">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${content.banner})`,
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
                <div className="max-w-2xl">
                    <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 text-shadow-lg">
                        {content.title}
                    </h1>

                    <div className="flex items-center space-x-4 mb-4 text-white text-shadow">
                        <span className="text-lg font-semibold">⭐ {content.rating}</span>
                        <span>•</span>
                        <span>{content.year}</span>
                        <span>•</span>
                        <span>{content.duration || `${content.seasons} Seasons`}</span>
                    </div>

                    <p className="text-white text-lg mb-8 line-clamp-3 text-shadow">
                        {content.description}
                    </p>

                    <div className="flex space-x-4">
                        <button
                            onClick={handlePlayClick}
                            className="bg-white hover:bg-gray-200 text-black font-bold px-8 py-3 rounded flex items-center space-x-2 transition shadow-lg hover:shadow-xl"
                        >
                            <span>▶</span>
                            <span>More Info</span>
                        </button>
                        <button
                            onClick={handleAddToList}
                            className="bg-gray-500/70 hover:bg-gray-500/50 text-white font-bold px-8 py-3 rounded flex items-center space-x-2 transition shadow-lg hover:shadow-xl backdrop-blur-sm"
                        >
                            <span>+</span>
                            <span>My List</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;
