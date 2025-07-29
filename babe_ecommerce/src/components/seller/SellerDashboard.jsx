import React, { useState } from 'react';
import Sidebar from '../../layout/Sidebar';
import { Routes, Route } from 'react-router-dom';

import SellerHome from './SellerHome';
import Products from './Products';
import Order from './Order';
import SellerNavbar from './SellerNavbar';
import Discount from './Discount';
import AddProduct from './AddProducts';
import ViewProducts from './ViewProducts';
import EditProducts from './EditProducts';
import EditDiscount from './EditDiscount';
import CreateDiscount from './CreateDiscount';
import PayoutRequest from './PayoutRequest';
import Inventory from './Inventory';
import AddInventory from './AddInventory';
import ChangePassword from './ChangePassword';
import ViewOrder from './ViewOrder';
import InventoryManagement from './InventoryManagement';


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
            <Route path="add_product" element={<AddProduct/>}/>
             <Route path="/view_product/:id" element={<ViewProducts/>}/>
             <Route path="edit_product/:id" element={<EditProducts/>}/>
              <Route path="create_discount"  element={<CreateDiscount/>}/>
             <Route path="edit_discount/:id" element={<EditDiscount/>}/>
             <Route path="payout_request" element={<PayoutRequest/>}/>
             <Route path="inventory" element={<Inventory/>}/>
             <Route path="add_inventory" element={<AddInventory/>}/>
             <Route path="change-password" element={<ChangePassword/>}/>
             <Route path="view_order" element={<ViewOrder/>}/>
             <Route path="inventory_management" element={<InventoryManagement/>}/>
             
          
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
