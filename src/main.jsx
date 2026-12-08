import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import App from './App'
import { MovieProvider } from './context/MovieContext'

import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MovieProvider>
        <App />
        <Toaster position="top-right" />
      </MovieProvider>
    </BrowserRouter>
  </StrictMode>,
)