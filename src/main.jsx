import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import Start from './Start.jsx'
import './global-style.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Start />
  </BrowserRouter>
)