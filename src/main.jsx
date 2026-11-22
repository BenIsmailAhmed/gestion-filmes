
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { FilmProvider } from './context/FilmContext'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FilmProvider>
        <App />
      </FilmProvider>
    </BrowserRouter>
  </StrictMode>,
)
