const API_URL = 'http://localhost:5000';

const apiRequest = async (endpoint, method = 'GET', body = null) => {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        method,
        headers,
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);
        const data = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                // Token expired or invalid
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                if (!window.location.pathname.includes('login.html')) {
                    window.location.href = 'login.html';
                }
            }
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

const auth = {
    login: (credentials) => apiRequest('/auth/login', 'POST', credentials),
    register: (userData) => apiRequest('/auth/register', 'POST', userData),
    getMe: () => apiRequest('/auth/me', 'GET'),
};

const products = {
    getAll: (params = '') => apiRequest(`/products${params}`, 'GET'),
    getOne: (id) => apiRequest(`/products/${id}`, 'GET'),
    create: (data) => apiRequest('/products', 'POST', data),
    update: (id, data) => apiRequest(`/products/${id}`, 'PUT', data),
    delete: (id) => apiRequest(`/products/${id}`, 'DELETE'),
};

const orders = {
    getAll: () => apiRequest('/orders', 'GET'),
    getOne: (id) => apiRequest(`/orders/${id}`, 'GET'),
    updateStatus: (id, status) => apiRequest(`/orders/${id}/status`, 'PUT', { status }),
    create: (data) => apiRequest('/orders', 'POST', data),
};

const admin = {
    getShops: () => apiRequest('/admin/shops', 'GET'),
    createShop: (data) => apiRequest('/admin/shops', 'POST', data),
    toggleUserStatus: (id, isActive) => apiRequest(`/admin/users/${id}/status`, 'PUT', { isActive }),
};
