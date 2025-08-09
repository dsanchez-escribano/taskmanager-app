import React, { useState, useEffect } from 'react'
import { Task, taskService, CreateTaskRequest } from '../services/taskService'

interface TaskCardProps {
  task: Task
  onUpdateTask: (task: Task) => void
  onDeleteTask: (taskId: number) => void
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdateTask, onDeleteTask }) => {
  const [showTimeInput, setShowTimeInput] = useState(false)
  const [workedHours, setWorkedHours] = useState(task.workedHours.toString())

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'URGENT': return 'border-red-500 bg-red-50'
      case 'HIGH': return 'border-orange-500 bg-orange-50'
      case 'MEDIUM': return 'border-yellow-500 bg-yellow-50'
      case 'LOW': return 'border-green-500 bg-green-50'
      default: return 'border-gray-500 bg-gray-50'
    }
  }

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'NEW': return 'bg-blue-100 text-blue-800'
      case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800'
      case 'REVIEW': return 'bg-purple-100 text-purple-800'
      case 'TESTING': return 'bg-orange-100 text-orange-800'
      case 'DONE': return 'bg-green-100 text-green-800'
      case 'BLOCKED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleStatusChange = async (newStatus: Task['status']) => {
    try {
      const updatedTask = await taskService.updateTaskStatus(task.id, newStatus)
      onUpdateTask(updatedTask)
    } catch (error) {
      console.error('Error updating task status:', error)
    }
  }

  const handleWorkedHoursUpdate = async () => {
    try {
      const hours = parseFloat(workedHours)
      if (!isNaN(hours)) {
        const updatedTask = await taskService.updateWorkedHours(task.id, hours)
        onUpdateTask(updatedTask)
        setShowTimeInput(false)
      }
    } catch (error) {
      console.error('Error updating worked hours:', error)
    }
  }

  return (
    <div className={`p-3 mb-3 border-l-4 rounded-lg shadow-sm ${getPriorityColor(task.priority)}`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900">{task.title}</h4>
        <div className="flex space-x-1">
          <select
            value={task.status}
            onChange={(e) => handleStatusChange(e.target.value as Task['status'])}
            className={`text-xs px-2 py-1 rounded-full border-0 ${getStatusColor(task.status)}`}
          >
            <option value="NEW">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="REVIEW">Review</option>
            <option value="TESTING">Testing</option>
            <option value="DONE">Done</option>
            <option value="BLOCKED">Blocked</option>
          </select>
          <button
            onClick={() => onDeleteTask(task.id)}
            className="text-red-600 hover:text-red-800"
            title="Eliminar tarea"
          >
            ×
          </button>
        </div>
      </div>
      
      {task.description && (
        <p className="text-sm text-gray-600 mb-2">{task.description}</p>
      )}
      
      <div className="flex flex-wrap gap-2 text-xs text-gray-500">
        {task.storyPoints && (
          <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
            SP: {task.storyPoints}
          </span>
        )}
        
        {task.estimatedHours && (
          <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded">
            Est: {task.estimatedHours}h
          </span>
        )}
        
        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded">
          <span className="cursor-pointer" onClick={() => setShowTimeInput(!showTimeInput)}>
            Trabajadas: {task.workedHours}h
          </span>
        </span>
        
        <span className={`px-2 py-1 rounded ${task.priority === 'HIGH' || task.priority === 'URGENT' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
          {task.priority}
        </span>
      </div>
      
      {showTimeInput && (
        <div className="mt-2 flex items-center space-x-2">
          <input
            type="number"
            step="0.5"
            value={workedHours}
            onChange={(e) => setWorkedHours(e.target.value)}
            className="w-20 px-2 py-1 border border-gray-300 rounded text-xs"
            placeholder="Horas"
          />
          <button
            onClick={handleWorkedHoursUpdate}
            className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
          >
            Actualizar
          </button>
          <button
            onClick={() => setShowTimeInput(false)}
            className="px-2 py-1 bg-gray-300 text-gray-700 text-xs rounded hover:bg-gray-400"
          >
            Cancelar
          </button>
        </div>
      )}
      
      {task.assignedUsers && task.assignedUsers.length > 0 && (
        <div className="mt-2">
          <div className="flex flex-wrap gap-1">
            {task.assignedUsers.map((user) => (
              <span key={user.id} className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded">
                {user.username}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

interface TaskColumnProps {
  title: string
  tasks: Task[]
  onUpdateTask: (task: Task) => void
  onDeleteTask: (taskId: number) => void
  onCreateTask: (taskListId: number, taskData: CreateTaskRequest) => void
  taskListId: number
}

const TaskColumn: React.FC<TaskColumnProps> = ({ 
  title, 
  tasks, 
  onUpdateTask, 
  onDeleteTask, 
  onCreateTask,
  taskListId 
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newTask, setNewTask] = useState<CreateTaskRequest>({
    title: '',
    description: '',
    priority: 'MEDIUM',
    estimatedHours: undefined,
    storyPoints: undefined
  })

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newTask.title.trim()) {
      await onCreateTask(taskListId, newTask)
      setNewTask({
        title: '',
        description: '',
        priority: 'MEDIUM',
        estimatedHours: undefined,
        storyPoints: undefined
      })
      setShowCreateForm(false)
    }
  }

  const totalEstimatedHours = tasks.reduce((sum, task) => sum + (task.estimatedHours || 0), 0)
  const totalWorkedHours = tasks.reduce((sum, task) => sum + task.workedHours, 0)
  const totalStoryPoints = tasks.reduce((sum, task) => sum + (task.storyPoints || 0), 0)

  return (
    <div className="bg-gray-50 rounded-lg p-4 min-h-[600px] w-80">
      <div className="mb-4">
        <h3 className="font-semibold text-gray-800 mb-2">{title} ({tasks.length})</h3>
        <div className="text-xs text-gray-500 space-y-1">
          <div>Est: {totalEstimatedHours}h | Trabajadas: {totalWorkedHours}h</div>
          <div>Story Points: {totalStoryPoints}</div>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>

      <div className="mt-4">
        {!showCreateForm ? (
          <button
            onClick={() => setShowCreateForm(true)}
            className="w-full p-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 hover:text-gray-600"
          >
            + Agregar tarea
          </button>
        ) : (
          <form onSubmit={handleCreateTask} className="space-y-2">
            <input
              type="text"
              placeholder="Título de la tarea"
              value={newTask.title}
              onChange={(e) => setNewTask({...newTask, title: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded text-sm"
              required
            />
            <textarea
              placeholder="Descripción (opcional)"
              value={newTask.description}
              onChange={(e) => setNewTask({...newTask, description: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded text-sm h-20 resize-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Horas estimadas"
                step="0.5"
                value={newTask.estimatedHours || ''}
                onChange={(e) => setNewTask({...newTask, estimatedHours: parseFloat(e.target.value) || undefined})}
                className="p-2 border border-gray-300 rounded text-sm"
              />
              <input
                type="number"
                placeholder="Story Points"
                value={newTask.storyPoints || ''}
                onChange={(e) => setNewTask({...newTask, storyPoints: parseInt(e.target.value) || undefined})}
                className="p-2 border border-gray-300 rounded text-sm"
              />
            </div>
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({...newTask, priority: e.target.value as Task['priority']})}
              className="w-full p-2 border border-gray-300 rounded text-sm"
            >
              <option value="LOW">Prioridad Baja</option>
              <option value="MEDIUM">Prioridad Media</option>
              <option value="HIGH">Prioridad Alta</option>
              <option value="URGENT">Urgente</option>
            </select>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                Crear
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="flex-1 px-3 py-2 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export { TaskCard, TaskColumn }
