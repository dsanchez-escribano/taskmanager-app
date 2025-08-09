import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Task, taskService, CreateTaskRequest } from '../services/taskService'
import { boardService, Board, TaskList } from '../services/boardService-simple'
import { TaskColumn } from '../components/TaskComponents'

const BoardView: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>()
  const navigate = useNavigate()
  const [board, setBoard] = useState<Board | null>(null)
  const [taskLists, setTaskLists] = useState<TaskList[]>([])
  const [tasks, setTasks] = useState<{ [taskListId: number]: Task[] }>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!boardId) {
      navigate('/dashboard')
      return
    }
    fetchBoardData()
  }, [boardId, navigate])

  const fetchBoardData = async () => {
    try {
      setIsLoading(true)
      const boardData = await boardService.getBoardById(parseInt(boardId!))
      setBoard(boardData)

      const taskListsData = await boardService.getTaskLists(parseInt(boardId!))
      setTaskLists(taskListsData)

      // Fetch tasks for each task list
      const tasksData: { [taskListId: number]: Task[] } = {}
      await Promise.all(
        taskListsData.map(async (taskList) => {
          try {
            const taskListTasks = await taskService.getTasksByTaskList(taskList.id)
            tasksData[taskList.id] = taskListTasks
          } catch (error) {
            console.error(`Error loading tasks for list ${taskList.id}:`, error)
            tasksData[taskList.id] = []
          }
        })
      )
      setTasks(tasksData)
    } catch (err: any) {
      console.error('Error loading board data:', err)
      setError('Error cargando el tablero')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateTask = async (taskListId: number, taskData: CreateTaskRequest) => {
    try {
      const newTask = await taskService.createTask(taskListId, taskData)
      setTasks(prev => ({
        ...prev,
        [taskListId]: [...(prev[taskListId] || []), newTask]
      }))
    } catch (error) {
      console.error('Error creating task:', error)
      setError('Error creando la tarea')
    }
  }

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => {
      const newTasks = { ...prev }
      
      // First pass: Remove the task from ALL lists to prevent any duplication
      Object.keys(newTasks).forEach(taskListId => {
        newTasks[parseInt(taskListId)] = newTasks[parseInt(taskListId)].filter(
          task => task.id !== updatedTask.id
        )
      })
      
      // Determine which column the task should be in based on its status
      const getTaskListIdForStatus = (status: Task['status']): number => {
        // Find the appropriate column based on the task status and column names
        const statusToColumnMap: { [key in Task['status']]: string[] } = {
          'NEW': ['to do', 'backlog', 'product backlog', 'user stories'],
          'IN_PROGRESS': ['in progress', 'development', 'sprint backlog'],
          'REVIEW': ['review', 'ready'],
          'TESTING': ['testing', 'integration'],
          'DONE': ['done'],
          'BLOCKED': ['blocked']
        }
        
        const searchTerms = statusToColumnMap[status]
        
        // Find matching column by name
        for (const term of searchTerms) {
          const matchingTaskList = taskLists.find(tl => 
            tl.name.toLowerCase().includes(term.toLowerCase())
          )
          if (matchingTaskList) {
            return matchingTaskList.id
          }
        }
        
        // Fallback: use position-based mapping for common methodologies
        const sortedTaskLists = [...taskLists].sort((a, b) => a.id - b.id)
        switch (status) {
          case 'NEW':
            return sortedTaskLists[0]?.id || taskLists[0]?.id
          case 'IN_PROGRESS':
            return sortedTaskLists[1]?.id || taskLists[Math.min(1, taskLists.length - 1)]?.id
          case 'REVIEW':
            return sortedTaskLists.length > 3 ? sortedTaskLists[3]?.id : sortedTaskLists[Math.min(2, sortedTaskLists.length - 1)]?.id
          case 'TESTING':
            return sortedTaskLists.length > 3 ? sortedTaskLists[sortedTaskLists.length - 2]?.id : sortedTaskLists[Math.max(0, sortedTaskLists.length - 2)]?.id
          case 'DONE':
            return sortedTaskLists[sortedTaskLists.length - 1]?.id || taskLists[taskLists.length - 1]?.id
          case 'BLOCKED':
            // For blocked, try to keep in current position, or fallback to first available
            return updatedTask.taskListId || sortedTaskLists[0]?.id
          default:
            return sortedTaskLists[0]?.id || taskLists[0]?.id
        }
      }
      
      const targetTaskListId = getTaskListIdForStatus(updatedTask.status)
      
      // Update the task's taskListId to match its new column
      const updatedTaskWithNewList = { ...updatedTask, taskListId: targetTaskListId }
      
      // Ensure the target column exists
      if (!newTasks[targetTaskListId]) {
        newTasks[targetTaskListId] = []
      }
      
      // Add the updated task to the appropriate column
      newTasks[targetTaskListId].push(updatedTaskWithNewList)
      
      return newTasks
    })
  }

  const handleDeleteTask = async (taskId: number) => {
    try {
      await taskService.deleteTask(taskId)
      // Remove task from state
      setTasks(prev => {
        const newTasks = { ...prev }
        Object.keys(newTasks).forEach(taskListId => {
          newTasks[parseInt(taskListId)] = newTasks[parseInt(taskListId)].filter(
            task => task.id !== taskId
          )
        })
        return newTasks
      })
    } catch (error) {
      console.error('Error deleting task:', error)
      setError('Error eliminando la tarea')
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Cargando tablero...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">{error}</div>
      </div>
    )
  }

  if (!board) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Tablero no encontrado</div>
      </div>
    )
  }

  const totalTasks = Object.values(tasks).reduce((total, taskList) => total + taskList.length, 0)
  const totalEstimated = Object.values(tasks).reduce((total, taskList) => 
    total + taskList.reduce((sum, task) => sum + (task.estimatedHours || 0), 0), 0
  )
  const totalWorked = Object.values(tasks).reduce((total, taskList) => 
    total + taskList.reduce((sum, task) => sum + task.workedHours, 0), 0
  )
  const totalStoryPoints = Object.values(tasks).reduce((total, taskList) => 
    total + taskList.reduce((sum, task) => sum + (task.storyPoints || 0), 0), 0
  )

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="mr-4 text-gray-500 hover:text-gray-700"
              >
                ← Volver
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{board.name}</h1>
                <p className="text-sm text-gray-500">
                  {board.methodology} • {totalTasks} tareas • {totalStoryPoints} SP
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <span>Estimado: {totalEstimated}h</span>
                <span>•</span>
                <span>Trabajado: {totalWorked}h</span>
                <span>•</span>
                <span className={`px-2 py-1 rounded ${totalWorked > totalEstimated ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                  {totalWorked > 0 && totalEstimated > 0 ? 
                    `${Math.round((totalWorked / totalEstimated) * 100)}%` : 
                    '0%'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Board Content */}
      <div className="max-w-full mx-auto p-6">
        <div className="flex space-x-6 overflow-x-auto pb-6">
          {taskLists.map((taskList) => (
            <TaskColumn
              key={taskList.id}
              title={taskList.name}
              tasks={tasks[taskList.id] || []}
              taskListId={taskList.id}
              onCreateTask={handleCreateTask}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default BoardView
