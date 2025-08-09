import axios from 'axios'

export interface CreateBoardRequest {
  name: string;
  description?: string;
  color?: string;
  methodology?: 'KANBAN' | 'SCRUM' | 'XP' | 'AGILE';
}

export interface TaskList {
  id: number
  name: string
  position: number
  boardId: number
}

const API_URL = '/boards'

export interface Board {
  id: number
  name: string
  description: string
  color: string
  methodology: 'KANBAN' | 'SCRUM' | 'XP' | 'AGILE'
  createdAt: string
  updatedAt: string
  owner: {
    id: number
    username: string
    email: string
  }
}

export interface CreateBoardRequest {
  name: string
  description?: string
  color?: string
  methodology?: 'KANBAN' | 'SCRUM' | 'XP' | 'AGILE'
}

export const boardService = {
  async getBoards(): Promise<Board[]> {
    const response = await axios.get(API_URL)
    return response.data
  },

  async getBoardById(boardId: number): Promise<Board> {
    const response = await axios.get(`${API_URL}/${boardId}`)
    return response.data
  },

  async getTaskLists(boardId: number): Promise<TaskList[]> {
    const response = await axios.get(`${API_URL}/${boardId}/lists`)
    return response.data
  },

  async createBoard(boardData: CreateBoardRequest): Promise<Board> {
    const response = await axios.post(API_URL, boardData)
    return response.data
  },

  async deleteBoard(boardId: number): Promise<void> {
    await axios.delete(`${API_URL}/${boardId}`)
  }
}
