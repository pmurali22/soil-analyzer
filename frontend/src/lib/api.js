const apiBaseFromEnv = import.meta.env.VITE_API_BASE_URL?.trim();

function resolveApiBase() {
  if (apiBaseFromEnv) {
    return apiBaseFromEnv.replace(/\/$/, '');
  }

  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    return 'http://localhost:8000';
  }

  return '/api';
}

export const API_BASE = resolveApiBase();
