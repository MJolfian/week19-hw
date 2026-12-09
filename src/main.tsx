import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <section className='w-9/10 max-w-150'>
      <App />
    </section>
  </StrictMode>,
)
