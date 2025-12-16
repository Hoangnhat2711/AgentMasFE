// API Configuration
export const API_CONFIG = {
  // Set this to false when you want to use real API
  USE_MOCK_API: true,
  
  // Base URLs
  MOCK_BASE_URL: '',
  REAL_BASE_URL: 'http://localhost:8000/api',
  
  // Timeouts
  TIMEOUT: 10000,
  
  // Headers
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
};

// Helper to get the appropriate base URL
export const getBaseUrl = () => {
  return API_CONFIG.USE_MOCK_API ? API_CONFIG.MOCK_BASE_URL : API_CONFIG.REAL_BASE_URL;
};

// Helper to get headers
export const getHeaders = () => {
  const headers = { ...API_CONFIG.DEFAULT_HEADERS };
  
  // Add auth token if available
  const token = localStorage.getItem('auth_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};