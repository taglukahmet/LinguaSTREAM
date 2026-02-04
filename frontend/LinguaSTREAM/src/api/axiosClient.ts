import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../stores/useAuthStore';
import { refreshToken as refreshAuthToken } from './userServices';

const API_BASE_URL = 'http://127.0.0.1:5138';

const axiosClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    }
});

axiosClient.interceptors.request.use(
    (config) => {
      const token = useAuthStore.getState().accessToken;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
  
  // Response Error Interceptor: Handles token refresh
  axiosClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
      const refreshToken = localStorage.getItem('refreshToken');
  
      // Check for 401 error, that we haven't retried, and that we have a refresh token
      if (error.response?.status === 401 && originalRequest && !originalRequest._retry && refreshToken) {
        originalRequest._retry = true; // Mark as retried
        
        try {
          // Call your refresh token service
          const { access, refresh: newRefresh } = await refreshAuthToken(refreshToken);
          
          // Update the store and localStorage
          useAuthStore.getState().setTokens(access);
          if (newRefresh) localStorage.setItem('refreshToken', newRefresh);
          
          // Update the header of the original request
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${access}`;
          }
          
          // Retry the original request
          return axiosClient(originalRequest);
  
        } catch (refreshError) {
          // If refresh fails, log the user out
          useAuthStore.getState().logout();
          return Promise.reject(refreshError);
        }
      }
      
      // For all other errors, just reject
      return Promise.reject(error);
    }
  );
  
  export default axiosClient;