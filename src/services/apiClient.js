import axios from 'axios';
import { STORAGE_KEYS, sessionStore, storage } from './storageService';

// In dev, Vite proxies `/api` to the Express server. In production, point this at the API origin.
const configuredBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const baseURL = configuredBase ? `${configuredBase}/api` : '/api';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Token lives in localStorage when "Remember me" is on, otherwise sessionStorage. */
export const readToken = () =>
  storage.getRaw(STORAGE_KEYS.token) ?? sessionStore.getRaw(STORAGE_KEYS.token);

export const apiClient = axios.create({ baseURL, timeout: 10000 });

apiClient.interceptors.request.use((request) => {
  const token = readToken();
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? 0;
    const message =
      error.response?.data?.error?.message ??
      (status === 0 ? 'Cannot reach the server right now.' : 'Something went wrong. Please try again.');
    return Promise.reject(new ApiError(message, status));
  },
);

/** True when the API answers at all (a degraded 503 still counts as reachable). */
export const pingHealth = async () => {
  try {
    await apiClient.get('/health', { timeout: 3000 });
    return true;
  } catch (error) {
    return Number(error?.status) > 0;
  }
};
