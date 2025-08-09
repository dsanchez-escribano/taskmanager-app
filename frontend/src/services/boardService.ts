import axios from 'axios'

const API_URL = '/api/boards'

export interface Board {
  id: number
  name: string
  description: string
  color: string
  createdAt: string
  updatedAt: string
  owner: {
    id: number
    username: string
    email: string
    firstName: string
    lastName: string
    role: string
  }
  taskLists?: TaskList[]
}

export interface TaskList {
  id: number
  name: string
  position: number
  createdAt: string
  updatedAt: string
  tasks?: Task[]
}

export interface Task {
  id: number
  title: string
  description: string
  position: number
  dueDate?: string
  createdAt: string
  updatedAt: string
  assignedUsers?: any[]
}

export interface CreateBoardRequest {
  name: string
  description?: string
  color?: string
}

// Configurar axios para incluir el token JWT en todas las peticiones
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const boardService = {
  async getBoards(): Promise<Board[]> {
    const response = await axios.get(API_URL)
    return response.data
  },

  async createBoard(boardData: CreateBoardRequest): Promise<Board> {
    const response = await axios.post(API_URL, boardData)
    return response.data
  },

  async getBoard(boardId: number): Promise<Board> {
    const response = await axios.get(`${API_URL}/${boardId}`)
    return response.data
  },

  async updateBoard(boardId: number, boardData: CreateBoardRequest): Promise<Board> {
    const response = await axios.put(`${API_URL}/${boardId}`, boardData)
    return response.data
  },

  async deleteBoard(boardId: number): Promise<void> {
    await axios.delete(`${API_URL}/${boardId}`)
  }
}
