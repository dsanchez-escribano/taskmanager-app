import axios from 'axios'

// Configure axios defaults globally
axios.defaults.baseURL = 'http://localhost:8080/api'

// Add a request interceptor to include the JWT token
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add a response interceptor to handle authentication errors
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('Axios error:', error.response?.status, error.response?.data, error.config?.url)
    
    // Only handle 401 (Unauthorized) errors, not 403 (Forbidden)
    if (error.response?.status === 401) {
      console.log('Token expired or invalid, redirecting to login')
      // Token is definitely expired or invalid
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      // Only redirect if not already on login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }
    
    // Log 403 errors but don't redirect automatically
    if (error.response?.status === 403) {
      console.log('Access forbidden - check token or permissions')
    }
    
    return Promise.reject(error)
  }
)

export default axios
