import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import React from 'react'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
 <BrowserRouter> 
 
    <App />
  </BrowserRouter>,
)
