import React from 'react'
import { Route, Routes } from 'react-router-dom'
import {toast,ToastContainer } from "react-toastify"
import Login from './auth/Login'
import Signup from './auth/Signup'
import "./App.css"

function App() {
  return (
    <div className='App'>
      <div className='app-container'>
        <div className='main-content'>
          <ToastContainer/>

          <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>
          </Routes>
        </div>
      </div>

    </div>
  )
}

export default App