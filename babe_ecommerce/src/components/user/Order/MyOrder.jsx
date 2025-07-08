import React from "react";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import { FaBoxOpen } from "react-icons/fa";

const MyOrder = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-10 satosi_regular">
        <h2 className="text-2xl font-bold mb-6 integral">Your Orders</h2>

        <div className="bg-white shadow rounded-lg p-6 border mt-10 border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <div>
              <p className="text-sm text-gray-600 font-medium">
                Order <span className="text-black">#fc190434-576a-4557-82d4-2e1de48ccab7</span>
              </p>
              <p className="text-xs text-gray-500">Placed on 01/07/2025</p>
            </div>
            <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full border border-yellow-300">
              pending
            </span>
          </div>

          <hr className="my-3" />

          {/* Order Item */}
          <div className="flex gap-4 items-center">
            <img
              src="https://picsum.photos/200/300"
              alt="Product"
              className="w-20 h-20 object-cover rounded-md border"
            />
            <div className="flex-1">
              <p className="font-semibold">sd</p>
              <p className="text-sm text-gray-600">Size: s,m | Color: red</p>
              <p className="text-sm text-gray-600">Quantity: 1</p>
            </div>
            <p className="text-right text-lg font-semibold text-gray-800 satosi_bold">₹425.22</p>
          </div>

          <hr className="my-4" />

          {/* Summary */}
          <div className="text-sm text-gray-600 space-y-1">
            <p>Discount: ₹0.00</p>
            <p className="font-semibold text-black">Total Paid: ₹435.22</p>
            <p className="text-gray-500">Payment: cash_on_delivery (pending)</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MyOrder;
