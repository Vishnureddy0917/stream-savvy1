import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ContentCard from '../components/ContentCard';
import { contentAPI } from '../services/api';

const Browse = () => {
    const [content, setContent] = useState([]);
    const [filteredContent, setFilteredContent] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadContent();
    }, []);

    useEffect(() => {
        filterContent();
    }, [searchQuery, selectedType, content]);

    const loadContent = async () => {
        try {
            const data = await contentAPI.getAll();
            setContent(data);
            setFilteredContent(data);
        } catch (error) {
            console.error('Failed to load content:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterContent = () => {
        let filtered = [...content];

        // Filter by type
        if (selectedType !== 'all') {
            filtered = filtered.filter(item => item.type === selectedType);
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(item =>
                item.title.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredContent(filtered);
    };

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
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

            <div className="pt-48 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
                <h1 className="text-white text-4xl font-bold mb-16">Browse</h1>

                {/* Filters */}
                <div className="mb-8 flex flex-col sm:flex-row gap-4 relative z-10">
                    <input
                        type="text"
                        placeholder="🔍 Search titles..."
                        value={searchQuery}
                        onChange={handleSearch}
                        className="flex-1 px-6 py-4 bg-gray-800/90 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400 text-lg font-medium shadow-lg backdrop-blur-sm border border-gray-700 hover:border-red-500 transition-all"
                    />

                    <div className="flex gap-2">
                        <button
                            onClick={() => setSelectedType('all')}
                            className={`px-6 py-4 rounded-lg font-semibold transition-all shadow-lg ${selectedType === 'all'
                                ? 'bg-red-600 text-white scale-105'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:scale-105'
                                }`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setSelectedType('movie')}
                            className={`px-6 py-4 rounded-lg font-semibold transition-all shadow-lg ${selectedType === 'movie'
                                ? 'bg-red-600 text-white scale-105'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:scale-105'
                                }`}
                        >
                            Movies
                        </button>
                        <button
                            onClick={() => setSelectedType('show')}
                            className={`px-6 py-4 rounded-lg font-semibold transition-all shadow-lg ${selectedType === 'show'
                                ? 'bg-red-600 text-white scale-105'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:scale-105'
                                }`}
                        >
                            TV Shows
                        </button>
                    </div>
                </div>

                {/* Results */}
                {filteredContent.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-gray-400 text-xl">No content found</p>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-400 mb-4">
                            {filteredContent.length} {filteredContent.length === 1 ? 'result' : 'results'}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {filteredContent.map((item) => (
                                <ContentCard key={item.id} content={item} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Browse;
