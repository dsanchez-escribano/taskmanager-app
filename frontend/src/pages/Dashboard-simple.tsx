import React from 'react'
import { useAuth } from '../contexts/AuthContext'

const Dashboard: React.FC = () => {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Bienvenido, {user?.username}!
          </h1>
          <p className="text-gray-600 mt-1">Gestiona tus proyectos y tareas</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <p>Dashboard funcionando correctamente</p>
        <p>Usuario: {user?.username}</p>
        <p>Email: {user?.email}</p>
      </div>
    </div>
  )
}

export default Dashboard
