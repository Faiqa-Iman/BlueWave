import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Suppress tracking prevention warnings
const originalWarn = console.warn;
console.warn = (...args) => {
  if (args[0]?.toString?.().includes('Tracking Prevention')) {
    return;
  }
  originalWarn(...args);
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
