import React, { useEffect, useState } from "react";
import {
  FaUserCircle,
  FaBoxOpen,
  FaMapMarkerAlt,
  FaSignOutAlt,
  FaTruck,
  FaRupeeSign,
} from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";
import useApi from "../hooks/useApi";
import endpoints from "../api/endpoints";
import { FaUser, FaEnvelope, FaPhoneAlt, FaUserTag, FaCheckCircle } from "react-icons/fa";

const Profile = () => {
  const { get } = useApi();
  const [user, setUser] = useState(null);
  const [order, setOrder] = useState([]);
  const [activeTab, setActiveTab] = useState("profile");
  const [addresses, setAddresses] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchUserById();
    fetchOrderById();
    fetchAddress()
  }, []);

  const fetchAddress = async () => {
    try {
      const response = await get(`${endpoints.getAddressesByUser}/${userId}`);
      setAddresses(response.data || []);
    } catch (error) {
      console.log("Error fetching Address by ID:", error);
    }
  };

  const fetchUserById = async () => {
    try {
      const response = await get(`${endpoints.getUserById}/${userId}`);
      setUser(response.data || []);
    } catch (error) {
      console.log("Error fetching user by ID:", error);
    }
  };


  const fetchOrderById = async () => {
    try {
      const response = await get(`${endpoints.getOrders}?userId${userId}`);
      setOrder(response.data || null);
    } catch (error) {
      console.log("Error fetching order:", error);
      setOrder(null);
    }
  };

  const renderTabContent = () => {
    if (activeTab === "profile") {
      return (
      
      
<div className="min-h-screen flex items-center justify-center  from-green-100 via-white to-blue-100 px-4">
  
  <div className="w-full max-w-md backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl p-8 border border-gray-300 transition-all duration-300 hover:shadow-3xl">

    {/* Profile Image */}
    <div className="flex flex-col items-center mb-8">
      <div className="w-36 h-36 rounded-full border-4 border-green-400 shadow-lg overflow-hidden">
        <img
          src={user?.profileImage || "https://via.placeholder.com/150"}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
      <h2 className="mt-4 text-2xl font-bold text-gray-800">{user?.fullName}</h2>
      <p className="text-sm text-gray-500">{user?.userType}</p>
    </div>

    {/* User Details */}
    <div className="space-y-4 text-[15px] text-gray-700">
      <div className="flex items-center gap-3">
        <FaEnvelope className="text-blue-500" />
        <span className="font-semibold text-gray-900">Email:</span>
        <span className="ml-auto truncate">{user?.email}</span>
      </div>

      <div className="flex items-center gap-3">
        <FaPhoneAlt className="text-green-500" />
        <span className="font-semibold text-gray-900">Phone:</span>
        <span className="ml-auto">{user?.phoneNo}</span>
      </div>

      <div className="flex items-center gap-3">
        <FaUserTag className="text-purple-500" />
        <span className="font-semibold text-gray-900">Role:</span>
        <span className="ml-auto">{user?.userType}</span>
      </div>

      <div className="flex items-center gap-3">
        <FaCheckCircle className="text-yellow-500" />
        <span className="font-semibold text-gray-900">Status:</span>
        <span
          className={`ml-auto font-medium px-3 py-1 rounded-full text-white text-xs ${
            user?.status === "Approved" ? "bg-green-500" : "bg-yellow-500"
          }`}
        >
          {user?.status}
        </span>
      </div>
    </div>
  </div>
</div>
      );
    }

   if (activeTab === "orders") {
  if (!order || order.length === 0) {
    return (
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">My Orders</h2>
        <div className="bg-white shadow-md border rounded-xl p-6 text-gray-600">
          <p>You have not placed any orders yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>
       <div className="max-h-[500px] overflow-y-auto pr-2 space-y-8">
    {order.map((ord) => (
      <div
        key={ord.id}
        className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 space-y-6"
      >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <FaBoxOpen className="text-blue-500" />
                <span className="font-semibold">Order Status:</span> {ord.orderStatus}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <FaTruck className="text-green-500" />
                <span className="font-semibold">Shipping To:</span>{" "}
                {ord.shippingAddress?.fullName} ({ord.shippingAddress?.phoneNumber})
              </div>
            </div>

            <div className="bg-gray-50 border rounded-xl p-4 text-sm">
              <p>
                <strong>Address:</strong> {ord.shippingAddress?.addressLine1},{" "}
                {ord.shippingAddress?.addressLine2}
              </p>
              <p>
                <strong>City:</strong> {ord.shippingAddress?.city},{" "}
                {ord.shippingAddress?.state} - {ord.shippingAddress?.postalCode}
              </p>
              <p>
                <strong>Landmark:</strong> {ord.shippingAddress?.landmark}
              </p>
              <p>
                <strong>Country:</strong> {ord.shippingAddress?.country}
              </p>
            </div>

            {ord.items?.map((item) => {
              const { product, variant } = item;
              return (
                <div key={item.id} className="flex gap-4">
                  <img
                    src={
                      variant?.variantImages?.[0]
                        ? `${variant.variantImages[0]}`
                        : "https://via.placeholder.com/150"
                    }
                    alt="Product"
                    className="w-28 h-28 rounded-xl object-cover border"
                  />
                  <div className="flex-1 space-y-1 text-sm text-gray-700">
                    <p><strong>Product:</strong> {product?.title}</p>
                    <p><strong>Brand:</strong> {product?.brand}</p>
                    <p>
                      <strong>Variant:</strong> {variant?.variantName} -{" "}
                      {variant?.color}, Size: {variant?.size}
                    </p>
                    <p><strong>Quantity:</strong> {item?.quantity}</p>
                    <p className="flex items-center">
                      <FaRupeeSign className="mr-1 text-green-600" />
                      <strong>{item?.price}</strong>
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-4 border-t border-gray-200">
              <div>
                <p><strong>Payment Method:</strong> {ord.paymentMethod?.toUpperCase()}</p>
                <p><strong>Payment Status:</strong> {ord.paymentStatus}</p>
              </div>
              <div>
                <p><strong>Shipping Fee:</strong> ₹{ord.shippingFee}</p>
                <p><strong>Total:</strong> ₹{ord.totalAmount}</p>
                <p><strong>Final Amount:</strong> ₹{ord.finalAmount}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


    if (activeTab === "address") {
      return (
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Address Book</h2>
          <div className="grid gap-4">
            {addresses.length > 0 ? (
              addresses.map((address, index) => (
                <div key={index} className="bg-white shadow-md border rounded-xl p-6">
                  <p className="font-medium text-gray-800">{address.fullName}</p>
                  <p className="text-sm text-gray-600">
                    {address.addressLine1}
                    {address.addressLine2 && `, ${address.addressLine2}`}
                    {address.landmark && `, Landmark: ${address.landmark}`}
                    , {address.city}, {address.state}, {address.country}
                  </p>
                  <p className="text-sm text-gray-600">PIN: {address.postalCode}</p>
                  {address.type && (
                    <p className="text-sm text-gray-500 capitalize">Type: {address.type}</p>
                  )}
                  {address.isDefault && (
                    <span className="text-xs text-green-600 font-semibold">
                      Default Address
                    </span>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No addresses found.</p>
            )}
          </div>
        </div>
      );
    }

    if (activeTab === "logout") {
      return <div className="text-center text-red-600 mt-4 font-semibold">You have been logged out.</div>;
    }

    return null;
  };

  const tabs = [
    { key: "profile", icon: <FaUserCircle />, label: "My Profile" },
    { key: "orders", icon: <FaBoxOpen />, label: "Orders" },
    { key: "address", icon: <FaMapMarkerAlt />, label: "Address Book" },
    { key: "logout", icon: <FaSignOutAlt />, label: "Logout", danger: true },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg md:flex overflow-hidden" style={{ height: "100vh" }}>
          <div className="w-full md:w-1/4 bg-gray-50 border-r p-6 space-y-8">
            <div className="flex items-center gap-3">
              <FaUserCircle size={40} className="text-gray-700" />
              <div>
                <p className="font-semibold text-gray-800">Hello,</p>
                <p className="text-sm text-gray-600">{user?.fullName || "User"}</p>
              </div>
            </div>

            <div className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-3 px-4 py-2 w-full rounded-lg text-left ${activeTab === tab.key
                    ? "bg-black text-white"
                    : tab.danger
                      ? "text-red-600 hover:bg-red-50"
                      : "hover:bg-gray-200 text-gray-800"
                    }`}
                >
                  {tab.icon}
                  <span className="text-sm">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="w-full md:w-3/4 p-6">{renderTabContent()}</div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
