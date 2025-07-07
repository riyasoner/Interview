import React from 'react';
import Sidebar from '../../layout/Sidebar';
import { Routes, Route } from 'react-router-dom';

import DashboardHome from './DashboardHome';
import Products from './Products';
import Orders from './Orders';
import Users from './Users';
import Categories from './Categories';
import AdminNavbar from './AdminNavbar';

function AdminDashboard() {
  return (
   

      <div className="flex min-h-screen bg-gray-100">
      <Sidebar userType={"admin"} />

      <div className="flex-1">
        <AdminNavbar /> {/* ✅ Navbar added here */}

        <div className="p-4">
          <Routes>
          <Route index element={<DashboardHome />} />
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="categories" element={<Categories />} />
          <Route index element={<DashboardHome />} />
        
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
