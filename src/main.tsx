import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './sweet.css'
import './mission-studio.css'
import './orbit-header.css'
import './ecosystem.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
