import React from 'react';
import Sidebar from '../../layout/Sidebar';
import { Routes, Route } from 'react-router-dom';

import SellerHome from './SellerHome';
import Products from './Products';
import Order from './Order';
import SellerNavbar from './SellerNavbar';
import Discount from './Discount';

function SellerDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar userType="seller" /> {/* 🟢 Seller type passed */}

      <div className="flex-1">
        <SellerNavbar />

        <div className="p-4">
          <Routes>
            <Route index element={<SellerHome />} />
            <Route path="dashboard" element={<SellerHome />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Order />} />
            <Route path="discount" element={<Discount/>}/>
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
