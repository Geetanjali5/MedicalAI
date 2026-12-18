const rawBase = import.meta.env.VITE_API_BASE_URL?.trim();

export const API_BASE = rawBase
  ? rawBase.replace(/\/+$/, '')
  : import.meta.env.DEV
  ? 'http://localhost:8000/api'
  : '/api';
