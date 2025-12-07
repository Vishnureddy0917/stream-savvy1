import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Auth API
export const authAPI = {
    login: async (email, password) => {
        const response = await api.get(`/users?email=${email}&password=${password}`);
        return response.data[0] || null;
    },

    register: async (userData) => {
        const response = await api.post('/users', {
            ...userData,
            watchlist: [],
        });
        return response.data;
    },
};

// Movies API
export const moviesAPI = {
    getAll: async () => {
        const response = await api.get('/movies');
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/movies/${id}`);
        return response.data;
    },

    getTrending: async () => {
        const response = await api.get('/movies?trending=true');
        return response.data;
    },

    getFeatured: async () => {
        const response = await api.get('/movies?featured=true');
        return response.data;
    },

    search: async (query) => {
        const response = await api.get(`/movies?title_like=${query}`);
        return response.data;
    },
};

// Shows API
export const showsAPI = {
    getAll: async () => {
        const response = await api.get('/shows');
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/shows/${id}`);
        return response.data;
    },

    getTrending: async () => {
        const response = await api.get('/shows?trending=true');
        return response.data;
    },

    getFeatured: async () => {
        const response = await api.get('/shows?featured=true');
        return response.data;
    },

    search: async (query) => {
        const response = await api.get(`/shows?title_like=${query}`);
        return response.data;
    },
};

// Content API (combined movies and shows)
export const contentAPI = {
    getAll: async () => {
        const [movies, shows] = await Promise.all([
            moviesAPI.getAll(),
            showsAPI.getAll(),
        ]);
        return [...movies, ...shows];
    },

    getTrending: async () => {
        const [movies, shows] = await Promise.all([
            moviesAPI.getTrending(),
            showsAPI.getTrending(),
        ]);
        return [...movies, ...shows];
    },

    search: async (query) => {
        const [movies, shows] = await Promise.all([
            moviesAPI.search(query),
            showsAPI.search(query),
        ]);
        return [...movies, ...shows];
    },
};

// Genres API
export const genresAPI = {
    getAll: async () => {
        const response = await api.get('/genres');
        return response.data;
    },
};

// Watchlist API
export const watchlistAPI = {
    get: async (userId) => {
        console.log('API: Getting watchlist for user', userId);
        const response = await api.get(`/users/${userId}`);
        console.log('API: Watchlist data:', response.data.watchlist);
        return response.data.watchlist || [];
    },

    add: async (userId, contentId) => {
        console.log('API: Adding content', contentId, 'to user', userId, 'watchlist');
        const user = await api.get(`/users/${userId}`);
        const watchlist = user.data.watchlist || [];
        console.log('API: Current watchlist:', watchlist);

        // Convert contentId to string for consistency
        const contentIdStr = String(contentId);
        console.log('API: Content ID as string:', contentIdStr);

        if (!watchlist.includes(contentIdStr)) {
            watchlist.push(contentIdStr);
            console.log('API: Updating watchlist to:', watchlist);
            await api.patch(`/users/${userId}`, { watchlist });
            console.log('API: Watchlist updated successfully');
        } else {
            console.log('API: Content already in watchlist');
        }

        return watchlist;
    },

    remove: async (userId, contentId) => {
        console.log('API: Removing content', contentId, 'from user', userId, 'watchlist');
        const user = await api.get(`/users/${userId}`);
        const watchlist = user.data.watchlist || [];
        console.log('API: Current watchlist:', watchlist);

        // Convert contentId to string for consistency
        const contentIdStr = String(contentId);
        console.log('API: Content ID as string:', contentIdStr);
        const updatedWatchlist = watchlist.filter(id => id !== contentIdStr);
        console.log('API: Updated watchlist:', updatedWatchlist);

        await api.patch(`/users/${userId}`, { watchlist: updatedWatchlist });
        console.log('API: Watchlist updated successfully');
        return updatedWatchlist;
    },
};

export default api;
