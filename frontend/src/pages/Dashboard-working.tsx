import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { boardService, Board, CreateBoardRequest } from '../services/boardService-simple'
import { methodologyService, MethodologiesResponse } from '../services/methodologyService'

const Dashboard: React.FC = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [boards, setBoards] = useState<Board[]>([])
  const [methodologies, setMethodologies] = useState<MethodologiesResponse>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [createBoardForm, setCreateBoardForm] = useState({
    name: '',
    description: '',
    color: '#3B82F6',
    methodology: 'KANBAN' as 'KANBAN' | 'SCRUM' | 'XP' | 'AGILE'
  })

  const predefinedColors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444',
    '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'
  ]

  useEffect(() => {
    fetchBoards()
    fetchMethodologies()
  }, [])

  const fetchBoards = async () => {
    try {
      const boardsData = await boardService.getBoards()
      setBoards(boardsData)
    } catch (err: any) {
      console.error('Error fetching boards:', err)
      setError('Error al cargar los tableros')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchMethodologies = async () => {
    try {
      const methodologiesData = await methodologyService.getAllMethodologies()
      setMethodologies(methodologiesData)
    } catch (err: any) {
      console.error('Error loading methodologies:', err)
    }
  }

  const handleCreateBoard = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const newBoard = await boardService.createBoard(createBoardForm)
      setBoards([newBoard, ...boards])
      setShowCreateModal(false)
      setCreateBoardForm({ name: '', description: '', color: '#3B82F6', methodology: 'KANBAN' })
    } catch (err: any) {
      console.error('Error creating board:', err)
      setError('Error al crear el tablero')
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-lg text-gray-600">Cargando tableros...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Bienvenido, {user?.username}!
          </h1>
          <p className="text-gray-600 mt-1">Gestiona tus proyectos y tareas</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center gap-2"
        >
          ➕ Crear Tablero
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {boards.map((board) => (
          <div
            key={board.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer"
            onClick={() => navigate(`/board/${board.id}`)}
          >
            <div 
              className="h-32 rounded-t-lg p-4 flex items-end"
              style={{ backgroundColor: board.color }}
            >
              <h3 className="text-white text-lg font-semibold truncate">
                {board.name}
              </h3>
            </div>
            <div className="p-4">
              <p className="text-gray-600 text-sm mb-3">
                {board.description || 'Sin descripción'}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {board.methodology}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    if (confirm('¿Eliminar este tablero?')) {
                      boardService.deleteBoard(board.id).then(() => {
                        setBoards(boards.filter(b => b.id !== board.id))
                      })
                    }
                  }}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {boards.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="text-gray-500 mb-4">
              <p className="text-lg">No tienes tableros todavía</p>
              <p className="text-sm">Crea tu primer tablero para comenzar</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg"
            >
              Crear mi primer tablero
            </button>
          </div>
        )}
      </div>

      {/* Modal para crear tablero */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Crear nuevo tablero</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleCreateBoard} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del tablero *
                </label>
                <input
                  type="text"
                  required
                  value={createBoardForm.name}
                  onChange={(e) => setCreateBoardForm({ ...createBoardForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: Proyecto Marketing"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  value={createBoardForm.description}
                  onChange={(e) => setCreateBoardForm({ ...createBoardForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Descripción opcional"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Color del tablero
                </label>
                <div className="flex gap-2 flex-wrap">
                  {predefinedColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setCreateBoardForm({ ...createBoardForm, color })}
                      className={`w-8 h-8 rounded-full border-2 ${
                        createBoardForm.color === color ? 'border-gray-800' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Methodology Selector */}
              <div>
                <label htmlFor="methodology" className="block text-sm font-medium text-gray-700 mb-2">
                  Metodología
                </label>
                <select
                  id="methodology"
                  value={createBoardForm.methodology}
                  onChange={(e) => setCreateBoardForm(prev => ({
                    ...prev,
                    methodology: e.target.value as 'KANBAN' | 'SCRUM' | 'XP' | 'AGILE'
                  }))}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  {Object.entries(methodologies).map(([key, info]) => (
                    <option key={key} value={key}>
                      {info.name}
                    </option>
                  ))}
                </select>
                {methodologies[createBoardForm.methodology] && (
                  <p className="text-xs text-gray-600 mt-1">
                    {methodologies[createBoardForm.methodology].description}
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                >
                  Crear tablero
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
