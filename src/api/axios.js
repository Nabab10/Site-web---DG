import axios from 'axios'

const getApiBaseURL = () => {
  const envUrl = import.meta.env.VITE_API_BASE_URL
  
  if (envUrl) {
    let url = envUrl.trim().replace(/\/$/, '')
    if (!url.endsWith('/api')) {
      url = url + '/api'
    }
    
    return url
  }
  return 'http://localhost:8001/api'
}

// Configuration de base d'Axios
const apiClient = axios.create({
  baseURL: getApiBaseURL(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

if (import.meta.env.DEV) {
  console.log('🔗 API Base URL:', getApiBaseURL())
}

// Intercepteur de requête
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Intercepteur de réponse
apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Gestion globale des erreurs
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default apiClient

