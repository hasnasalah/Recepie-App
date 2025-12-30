import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from "react-router-dom";
import './index.css'
import App from './App.tsx'
import { FavProvider } from './context/FavoriteContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <FavProvider>
    <App />
    </FavProvider>
    </BrowserRouter>
  </StrictMode>,
)
