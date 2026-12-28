import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <section className='w-9/10 max-w-200'>
      <App />
    </section>
    </Provider>
  </StrictMode>,
)
