import React, { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { toast, ToastContainer } from "react-toastify"
import Login from './auth/Login'
import Signup from './auth/Signup'
import "./App.css"
import AdminDashboard from './components/admin/AdminDashboard'
import SellerDashboard from './components/seller/SellerDashboard'
import UserDashboard from './components/user/UserDashboard'
import Profile from './layout/Profile'
import ForgotPassword from './auth/ForgotPassword'
import ResetPassword from './auth/ResetPassword'
import BecomerSeller from './layout/BecomerSeller'
import ShareLink from './layout/ShareLink'
import ScrollToTop from './layout/ScrollToTop'
import ProtectedRoute from './layout/ProtectedRoute'

function App() {
   const location = useLocation();

  useEffect(() => {
    // Dismiss all toasts when route changes
    toast.dismiss();
  }, [location]);
  return (
    <div className='App'>
      <div className='app-container'>
        <div className='main-content'>
          <ScrollToTop />
          <ToastContainer
            position="top-center" // or "bottom-center"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />


          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path='/forgot_password' element={<ForgotPassword />} />

            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/resetPassword" element={<ResetPassword />} />
            <Route path="/become_seller" element={<BecomerSeller />} />
            <Route path="/ecommerce/product/:slug" element={<ShareLink />} />
            {/* Admin seller Dashboard */}

            <Route path="/admin/*" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/seller/*" element={<ProtectedRoute><SellerDashboard /></ProtectedRoute>} />
            <Route path="/*" element={<UserDashboard />} />

          </Routes>
        </div>
      </div>

    </div>
  )
}

export default App