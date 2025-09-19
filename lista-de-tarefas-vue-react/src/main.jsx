import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactApp from './components/react/ReactApp.jsx'
import './index.css'

createRoot(document.getElementById('react-root')).render(
  <StrictMode>
    <ReactApp />
  </StrictMode>,
)
