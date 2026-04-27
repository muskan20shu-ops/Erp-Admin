const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

const request = async (path, options = {}) => {
  const token = localStorage.getItem('erp_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API_BASE}${path}`, { headers, ...options });
  const body = await response.json();
  if (!response.ok) {
    throw new Error(body.message || 'Request failed');
  }
  return body;
};

export default request;
