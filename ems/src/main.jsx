import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import TaskContext from './context/TaskContext.jsx'
import { setlocalStorage } from "./utils/localStorage";

setlocalStorage(); // run once

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <TaskContext>
        <App />
      </TaskContext>
    </AuthProvider>
  </StrictMode>
)