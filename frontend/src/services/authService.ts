import axios from 'axios'

const API_URL = '/auth'

interface LoginRequest {
  username: string
  password: string
}

interface RegisterRequest {
  username: string
  email: string
  password: string
  firstName?: string
  lastName?: string
}

interface AuthResponse {
  token: string
  type: string
  id: number
  username: string
  email: string
  role: string
}

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await axios.post(`${API_URL}/login`, credentials)
    return response.data
  },

  async register(userData: RegisterRequest): Promise<string> {
    const response = await axios.post(`${API_URL}/register`, userData)
    return response.data
  }
}
