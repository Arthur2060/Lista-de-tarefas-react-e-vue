import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ReactApp from './components/react/App.jsx'
import VueApp from './components/vue/App.vue'

createRoot(VueApp).mount('vue-root')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactApp />
  </StrictMode>,
)
