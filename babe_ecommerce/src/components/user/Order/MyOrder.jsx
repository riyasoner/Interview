import React, { useEffect, useState } from "react";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";

const MyOrder = () => {
  const userId = localStorage.getItem("userId");
  const { get } = useApi();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrdersByUserId();
  }, []);

  const fetchOrdersByUserId = async () => {
    try {
      const response = await get(`${endpoints.getOrders}?userId=${userId}`);
      setOrders(response.data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const renderOrders = () => {
    if (loading) {
      return <p className="text-center text-gray-500 py-10">Loading your orders...</p>;
    }

    if (!orders.length) {
      return (
        <div className="text-center text-gray-600 text-lg py-20">
          You haven't placed any orders yet.
        </div>
      );
    }

    return orders.map((order) => {
      const {
        id,
        createdAt,
        paymentStatus,
        finalAmount,
        discount,
        paymentMethod,
        items = [],
      } = order;

      return (
        <div
          key={id}
          className="bg-white shadow-md border border-gray-200 rounded-2xl p-6 mb-8"
        >
          {/* Order Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
            <div>
              <p className="text-gray-700 font-medium">
                <span className="text-black">Order ID:</span> #{id}
              </p>
              <p className="text-xs text-gray-500">
                Placed on: {new Date(createdAt).toLocaleDateString("en-IN")}
              </p>
              <p  className="text-xs text-gray-500">Delivery Status: {order?.orderStatus}</p>
            </div>
            <span
              className={`text-xs px-3 py-1 rounded-full border font-medium ${
                paymentStatus === "Paid"
                  ? "bg-green-100 text-green-700 border-green-300"
                  : "bg-yellow-100 text-yellow-700 border-yellow-300"
              }`}
            >
              {paymentStatus}
            </span>
          </div>

          <div className="space-y-4">
            {items.map((item) => {
              const { product = {}, variant = {} } = item;
              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-4 items-start sm:items-center border-t pt-4"
                >
                  <img
                    src={variant?.variantImages?.[0] || "https://via.placeholder.com/80"}
                    alt={product?.title}
                    className="w-24 h-24 object-cover rounded-md border"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{product?.title}</p>
                    <p className="text-sm text-gray-600">
                      Size: {variant?.size} | Color: {variant?.color}
                    </p>
                    <p className="text-sm text-gray-600">Quantity: {item?.quantity}</p>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">
                    ₹{item?.price}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600">
            <p>Discount: <span className="text-black">₹{discount}</span></p>
            <p className="font-semibold text-black">Total Paid: ₹{finalAmount}</p>
            <p>
              Payment Method:{" "}
              <span className="capitalize text-black">
                {paymentMethod} ({paymentStatus})
              </span>
            </p>
          </div>
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center sm:text-left">
          My Orders
        </h2>
        {renderOrders()}
      </main>
      <Footer />
    </div>
  );
};

export default MyOrder;
