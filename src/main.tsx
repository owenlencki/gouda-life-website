import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted variable fonts (font-display: swap handled by fontsource)
import '@fontsource-variable/fraunces'
import '@fontsource-variable/hanken-grotesk'

import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
