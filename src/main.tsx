
import { createRoot } from 'react-dom/client'
import './styles/main.scss'
import './styles/pages/dashboard.scss'
import App from './index.tsx'
import { BrowserRouter } from 'react-router-dom'
import React from 'react'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
