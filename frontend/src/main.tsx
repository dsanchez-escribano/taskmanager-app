import React from 'react'
import ReactDOM from 'react-dom/client'
import './services/axiosConfig'  // Configure axios globally
import App from './App.tsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
