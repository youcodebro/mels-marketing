import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MelsMarketingSite from './MelsMarketingSite.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MelsMarketingSite />
  </StrictMode>,
)