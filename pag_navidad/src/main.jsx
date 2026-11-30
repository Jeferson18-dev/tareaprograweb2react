import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter} from 'react-router-dom'
import Navidad from  './Navidad.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navidad/>
  </BrowserRouter>,
)
