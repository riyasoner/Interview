import React, { useState } from 'react';
import Sidebar from '../../layout/Sidebar';
import { Routes, Route } from 'react-router-dom';

import SellerHome from './SellerHome';
import Products from './Products';
import Order from './Order';
import SellerNavbar from './SellerNavbar';
import Discount from './Discount';


function SellerDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar with toggle */}
      <Sidebar userType="seller" isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Right Section adjusts with sidebar */}
      <div
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? 'ml-64' : 'ml-16'
        } flex flex-col min-h-screen`}
      >
        <SellerNavbar />

        <div className="flex-1 overflow-y-auto p-4">
          <Routes>
            <Route index element={<SellerHome />} />
            <Route path="dashboard" element={<SellerHome />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Order />} />
            <Route path="discount" element={<Discount />} />
          
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
