const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function getToken() {
  return localStorage.getItem('adminToken');
}

export async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (response.status === 401) {
    localStorage.removeItem('adminToken');
    window.dispatchEvent(new CustomEvent('auth:logout'));
  }

  return { ok: response.ok, status: response.status, data };
}

// Auth
export const authApi = {
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (email, password, name) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),
  me: () => request('/auth/me'),
};

// Admin
export const adminApi = {
  dashboard: () => request('/admin/dashboard'),
  orders: (params = {}) =>
    request('/admin/orders?' + new URLSearchParams(params).toString()),
  order: (id) => request(`/admin/orders/${id}`),
  photos: (params = {}) =>
    request('/admin/photos?' + new URLSearchParams(params).toString()),
  magazines: () => request('/admin/magazines'),
  health: () => request('/admin/health'),
  syncFulfillment: (orderId) =>
    request(`/admin/orders/${orderId}/sync-fulfillment`, { method: 'POST' }),
};

// Flipbook
export const flipbookApi = {
  magazines: () => request('/flipbook/magazines'),
  magazine: (id) => request(`/flipbook/magazines/${id}`),
  embed: (id, sessionId) =>
    request(`/flipbook/magazines/${id}/embed?sessionId=${sessionId}`),
  verify: (id, body) =>
    request(`/flipbook/magazines/${id}/verify`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  sync: () => request('/flipbook/sync', { method: 'POST' }),
};

// Photos
export const photosApi = {
  upload: (formData) =>
    fetch(`${API_BASE_URL}/photos/upload`, {
      method: 'POST',
      body: formData,
      headers: getToken() ? { Authorization: `Bearer ${getToken()}` } : {},
    }).then((r) => r.json()),
  list: (sessionId) =>
    request(`/photos?sessionId=${encodeURIComponent(sessionId)}`),
  get: (id) => request(`/photos/${id}`),
  delete: (id) => request(`/photos/${id}`, { method: 'DELETE' }),
};

// Cart
export const cartApi = {
  get: (sessionId) =>
    request(`/cart?sessionId=${encodeURIComponent(sessionId)}`),
  addItem: (body) =>
    request('/cart/items', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  updateItem: (itemId, sessionId, quantity) =>
    request(`/cart/items/${itemId}?sessionId=${encodeURIComponent(sessionId)}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    }),
  removeItem: (itemId, sessionId) =>
    request(
      `/cart/items/${itemId}?sessionId=${encodeURIComponent(sessionId)}`,
      { method: 'DELETE' }
    ),
  clear: (sessionId) =>
    request(`/cart?sessionId=${encodeURIComponent(sessionId)}`, {
      method: 'DELETE',
    }),
};

// Orders
export const ordersApi = {
  create: (body) =>
    request('/orders', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  list: (sessionId) =>
    request(`/orders?sessionId=${encodeURIComponent(sessionId)}`),
  get: (id) => request(`/orders/${id}`),
  pay: (id, paymentIntentId) =>
    request(`/orders/${id}/pay`, {
      method: 'POST',
      body: JSON.stringify({ paymentIntentId }),
    }),
};

export { API_BASE_URL, getToken };
