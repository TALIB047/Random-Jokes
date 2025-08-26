import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Jokes from './Jokes.jsx'

createRoot(document.getElementById('root')).render(
  //<StrictMode>
   // <App />
    <Jokes/>
  // </StrictMode>,
)
