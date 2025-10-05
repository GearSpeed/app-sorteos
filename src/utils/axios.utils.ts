import axios from 'axios';
import type { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Axios instance for API requests.
 * Base URL: `${API_BASE_URL}/api`
 * Timeout: 30 seconds
 * Headers:
 *  - Content-Type: application/json
 *  - x-api-key: Backend API key from VITE_BACKEND_API_KEY
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor for API requests.
 * Adds the x-api-key header with the backend API key from VITE_BACKEND_API_KEY.
 * Logs the request method, URL, and headers.
 */
apiClient.interceptors.request.use(
  (config) => {
    const backendApiKey = import.meta.env.VITE_BACKEND_API_KEY;
    if (backendApiKey) {
      config.headers['x-api-key'] = backendApiKey;
    }
    
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error: AxiosError) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for API requests.
 * Logs the response status, URL, and data.
 * Returns the response data.
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response.data;
  },
  (error: AxiosError) => {
    console.error(`API Error: ${error.response?.status} ${error.config?.url}`, error.response?.data);
    return Promise.reject(error);
  }
);

export default apiClient;