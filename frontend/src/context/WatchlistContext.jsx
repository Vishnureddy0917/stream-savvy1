import { createContext, useContext, useState, useEffect } from 'react';
import { watchlistAPI } from '../services/api';
import { useAuth } from './AuthContext';

const WatchlistContext = createContext(null);

export const useWatchlist = () => {
    const context = useContext(WatchlistContext);
    if (!context) {
        throw new Error('useWatchlist must be used within WatchlistProvider');
    }
    return context;
};

export const WatchlistProvider = ({ children }) => {
    const { user } = useAuth();
    const [watchlist, setWatchlist] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            loadWatchlist();
        } else {
            setWatchlist([]);
        }
    }, [user]);

    const loadWatchlist = async () => {
        if (!user) return;

        setLoading(true);
        try {
            const data = await watchlistAPI.get(user.id);
            setWatchlist(data);
        } catch (error) {
            console.error('Failed to load watchlist:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToWatchlist = async (contentId) => {
        if (!user) return { success: false, error: 'Please login first' };

        try {
            console.log('WatchlistContext: Adding content', contentId, 'for user', user.id);
            const updatedWatchlist = await watchlistAPI.add(user.id, contentId);
            console.log('WatchlistContext: Updated watchlist:', updatedWatchlist);
            setWatchlist(updatedWatchlist);
            return { success: true };
        } catch (error) {
            console.error('WatchlistContext: Add error:', error);
            return { success: false, error: error.message };
        }
    };

    const removeFromWatchlist = async (contentId) => {
        if (!user) return { success: false, error: 'Please login first' };

        try {
            console.log('WatchlistContext: Removing content', contentId, 'for user', user.id);
            const updatedWatchlist = await watchlistAPI.remove(user.id, contentId);
            console.log('WatchlistContext: Updated watchlist:', updatedWatchlist);
            setWatchlist(updatedWatchlist);
            return { success: true };
        } catch (error) {
            console.error('WatchlistContext: Remove error:', error);
            return { success: false, error: error.message };
        }
    };

    const isInWatchlist = (contentId) => {
        // Convert both to strings for comparison since watchlist stores strings
        return watchlist.includes(String(contentId));
    };

    const value = {
        watchlist,
        loading,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
    };

    return (
        <WatchlistContext.Provider value={value}>
            {children}
        </WatchlistContext.Provider>
    );
};
