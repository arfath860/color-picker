import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Parent from './Component/Parent'
import { BrowserRouter } from 'react-router-dom'
import Side from './Component/Side'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Parent/>
    </BrowserRouter>
  </StrictMode>,
)
