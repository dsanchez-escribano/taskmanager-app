import axios from 'axios'

export interface Task {
  id: number
  title: string
  description: string
  position: number
  dueDate?: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  status: 'NEW' | 'IN_PROGRESS' | 'REVIEW' | 'TESTING' | 'DONE' | 'BLOCKED'
  estimatedHours?: number
  workedHours: number
  storyPoints?: number
  createdAt: string
  updatedAt: string
  taskListId: number
  assignedUsers?: User[]
}

export interface User {
  id: number
  username: string
  email: string
}

export interface CreateTaskRequest {
  title: string
  description?: string
  dueDate?: string
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  status?: 'NEW' | 'IN_PROGRESS' | 'REVIEW' | 'TESTING' | 'DONE' | 'BLOCKED'
  estimatedHours?: number
  storyPoints?: number
  assignedUserIds?: number[]
}

const API_URL = '/tasks'

export const taskService = {
  // Get tasks by task list
  getTasksByTaskList: async (taskListId: number): Promise<Task[]> => {
    const response = await axios.get(`${API_URL}/list/${taskListId}`)
    return response.data
  },

  // Create a new task
  createTask: async (taskListId: number, taskData: CreateTaskRequest): Promise<Task> => {
    const response = await axios.post(`${API_URL}/list/${taskListId}`, taskData)
    return response.data
  },

  // Get a specific task
  getTask: async (taskId: number): Promise<Task> => {
    const response = await axios.get(`${API_URL}/${taskId}`)
    return response.data
  },

  // Update a task
  updateTask: async (taskId: number, taskData: CreateTaskRequest): Promise<Task> => {
    const response = await axios.put(`${API_URL}/${taskId}`, taskData)
    return response.data
  },

  // Delete a task
  deleteTask: async (taskId: number): Promise<void> => {
    await axios.delete(`${API_URL}/${taskId}`)
  },

  // Move task to different list
  moveTask: async (taskId: number, newTaskListId: number, position: number): Promise<Task> => {
    const response = await axios.put(`${API_URL}/${taskId}/move`, null, {
      params: { newTaskListId, position }
    })
    return response.data
  },

  // Update worked hours
  updateWorkedHours: async (taskId: number, workedHours: number): Promise<Task> => {
    const response = await axios.put(`${API_URL}/${taskId}/time`, null, {
      params: { workedHours }
    })
    return response.data
  },

  // Update task status
  updateTaskStatus: async (taskId: number, status: Task['status']): Promise<Task> => {
    const response = await axios.put(`${API_URL}/${taskId}/status`, null, {
      params: { status }
    })
    return response.data
  }
}
