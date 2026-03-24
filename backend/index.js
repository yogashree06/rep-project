// frontend/src/main.jsx - This is the file your index.html loads

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Imports your main application component
import './index.css' // Imports global CSS styles

// Find the root element defined in index.html (the one with id="root")
ReactDOM.createRoot(document.getElementById('root')).render(
  // Use React.StrictMode for development checks
  <React.StrictMode>
    <App /> {/* Render your main React application component */}
  </React.StrictMode>,
)