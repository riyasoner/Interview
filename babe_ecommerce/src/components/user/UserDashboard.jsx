import React from 'react'
import { Route, Routes } from 'react-router-dom'
import UserHome from './UserHome'

function UserDashboard() {
  return (
    <div>

        <Routes>
             {/* Default Route - Show Admin Home when Admin Dashboard Opens */}
            <Route index element={<UserHome/>}/>
            <Route path='/home' element={<UserHome/>}/>
        </Routes>
    </div>
  )
}

export default UserDashboard