import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true
});

export const IMAGE_BASE = 'http://localhost:5000';
export const resolveImage = (path) => {
  if (!path) return '/images/placeholder-furniture.jpg';
  if (path.startsWith('/uploads')) return `${IMAGE_BASE}${path}`;
  return path;
};

export default api;
