import React from "react";
import {
  FaShoppingCart,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaDownload,
} from "react-icons/fa";

const Orders = () => {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold satosi_bold">Orders Management</h2>
          <p className="text-gray-500 satosi_light">
            View and manage all customer orders in one place.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800" style={{borderRadius:"10px"}}>
          <FaDownload />
          Export Orders
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 satosi_regular">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 text-blue-600 font-bold">
            <FaShoppingCart />
            <span>Total Orders</span>
          </div>
          <h3 className="text-2xl mt-2 satosi_bold">1</h3>
          <p className="text-sm text-green-500">↑ 8.2% from last month</p>
        </div>

        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 text-yellow-600 font-bold">
            <FaClock />
            <span>Pending Orders</span>
          </div>
          <h3 className="text-2xl mt-2 satosi_bold">1</h3>
          <p className="text-sm text-red-500">↓ 2.5% from last month</p>
        </div>

        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 text-green-600 font-bold">
            <FaCheckCircle />
            <span>Completed Orders</span>
          </div>
          <h3 className="text-2xl mt-2 satosi_bold">0</h3>
          <p className="text-sm text-green-500">↑ 12.5% from last month</p>
        </div>

        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 text-red-600 font-bold">
            <FaTimesCircle />
            <span>Cancelled Orders</span>
          </div>
          <h3 className="text-2xl mt-2 satosi_bold">0</h3>
          <p className="text-sm text-red-500">↓ 5% from last month</p>
        </div>
      </div>

      {/* Order Table */}
      <div className="overflow-x-auto bg-white border rounded-xl shadow-sm satosi_regular">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Seller</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Date</th>
              <th className="p-4">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t hover:bg-gray-50">
              <td className="p-4 text-purple-700 font-medium">
                fc190434-576a-4557-82d4-2e1de48ccab7
              </td>
              <td className="p-4">
                <p className="font-semibold">Riya Soner</p>
                <p className="text-sm text-gray-500">riyasoner@gmail.com</p>
              </td>
              <td className="p-4">Riya Soner</td>
              <td className="p-4">
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                  pending
                </span>
              </td>
              <td className="p-4">Jul 1, 2025</td>
              <td className="p-4 font-semibold">$435.22</td>
            </tr>
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between items-center p-4">
          <p className="text-sm text-gray-500">Showing 1 to 1 of 1 results</p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-1 border rounded-md hover:bg-gray-100">
              Previous
            </button>
            <button className="px-4 py-1 border rounded-md hover:bg-gray-100">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
