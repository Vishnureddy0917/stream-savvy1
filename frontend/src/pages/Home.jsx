import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import ContentRow from '../components/ContentRow';
import { moviesAPI, showsAPI, contentAPI } from '../services/api';

const Home = () => {
    const [featured, setFeatured] = useState(null);
    const [trending, setTrending] = useState([]);
    const [movies, setMovies] = useState([]);
    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadContent();
    }, []);

    const loadContent = async () => {
        try {
            const [featuredMovies, trendingContent, allMovies, allShows] = await Promise.all([
                moviesAPI.getFeatured(),
                contentAPI.getTrending(),
                moviesAPI.getAll(),
                showsAPI.getAll(),
            ]);

            setFeatured(featuredMovies[0] || trendingContent[0]);
            setTrending(trendingContent);
            setMovies(allMovies);
            setShows(allShows);
        } catch (error) {
            console.error('Failed to load content:', error);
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
            <HeroBanner content={featured} />

            <div className="relative -mt-32 z-10 space-y-8 pb-16">
                <ContentRow title="Trending Now" content={trending} />
                <ContentRow title="Popular Movies" content={movies} />
                <ContentRow title="TV Shows" content={shows} />
            </div>
        </div>
    );
};

export default Home;
