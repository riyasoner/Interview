import React, { useState } from "react";
import {
  FaUserCircle,
  FaBoxOpen,
  FaMapMarkerAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h2>
            <div className="bg-white shadow-md border rounded-xl p-6 space-y-3">
              <p><span className="font-medium text-gray-700">Full Name:</span> John Doe</p>
              <p><span className="font-medium text-gray-700">Email:</span> johndoe@example.com</p>
              <p><span className="font-medium text-gray-700">Phone:</span> +91 9876543210</p>
            </div>
          </div>
        );
      case "orders":
        return (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">My Orders</h2>
            <div className="bg-white shadow-md border rounded-xl p-6 text-gray-600">
              <p>You have not placed any orders yet.</p>
            </div>
          </div>
        );
      case "address":
        return (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Address Book</h2>
            <div className="grid gap-4">
              <div className="bg-white shadow-md border rounded-xl p-6">
                <p className="font-medium text-gray-800">Home Address</p>
                <p className="text-sm text-gray-600">123 Street, New Delhi, India</p>
                <p className="text-sm text-gray-600">PIN: 110001</p>
              </div>
              <div className="bg-white shadow-md border rounded-xl p-6">
                <p className="font-medium text-gray-800">Office Address</p>
                <p className="text-sm text-gray-600">456 Corporate Park, Gurgaon, India</p>
                <p className="text-sm text-gray-600">PIN: 122001</p>
              </div>
            </div>
          </div>
        );
      case "logout":
        return (
          <div className="text-center text-red-600 mt-4 font-semibold">
            You have been logged out.
          </div>
        );
      default:
        return null;
    }
  };

  const tabs = [
    { key: "profile", icon: <FaUserCircle />, label: "My Profile" },
    { key: "orders", icon: <FaBoxOpen />, label: "Orders" },
    { key: "address", icon: <FaMapMarkerAlt />, label: "Address Book" },
    { key: "logout", icon: <FaSignOutAlt />, label: "Logout", danger: true },
  ];

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg md:flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 bg-gray-50 border-r p-6 space-y-8">
          <div className="flex items-center gap-3">
            <FaUserCircle size={40} className="text-gray-700" />
            <div>
              <p className="font-semibold text-gray-800">Hello,</p>
              <p className="text-sm text-gray-600">John Doe</p>
            </div>
          </div>

          <div className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-3 px-4 py-2 w-full rounded-lg text-left ${
                  activeTab === tab.key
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

        {/* Content Area */}
        <div className="w-full md:w-3/4 p-6">{renderTabContent()}</div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Profile;
