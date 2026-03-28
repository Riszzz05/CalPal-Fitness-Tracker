import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('calpal_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 errors globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('calpal_token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    me: () => api.get('/auth/me'),
};

// Metrics
export const metricsAPI = {
    setup: (data) => api.post('/metrics/setup', data),
    get: () => api.get('/metrics'),
    weighIn: (data) => api.post('/metrics/weigh-in', data),
};

// Food
export const foodAPI = {
    search: (q) => api.get(`/food/search?q=${encodeURIComponent(q)}`),
    log: (data) => api.post('/food/log', data),
    today: () => api.get('/food/today'),
    deleteLog: (id) => api.delete(`/food/log/${id}`),
};

// Hydration
export const hydrationAPI = {
    log: (data) => api.post('/hydration/log', data),
    today: () => api.get('/hydration/today'),
    deleteLog: (id) => api.delete(`/hydration/log/${id}`),
};

// History
export const historyAPI = {
    getMonth: (month, year) => api.get(`/history?month=${month}&year=${year}`),
    getDate: (date) => api.get(`/history/${date}`),
};

export default api;
