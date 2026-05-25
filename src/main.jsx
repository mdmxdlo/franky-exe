import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './utils/gsap' // Register GSAP plugins before anything renders
import './styles/globals.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
