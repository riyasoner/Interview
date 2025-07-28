import React, { useState, useRef, useEffect } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify"
import { FaUser, FaLock, FaSignOutAlt } from "react-icons/fa"

const SellerNavbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate()

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full bg-white px-4 py-3  flex items-center justify-between shadow-sm">
      {/* Left: Announcement */}
      <div className="text-sm font-semibold py-3 text-gray-700">
        {/* 📢 Big Sale is Live! Check out the new orders now. */}
      </div>

      {/* Center: Search Bar */}
      {/* <div className="flex items-center w-1/2 max-w-md">
        <input
          type="text"
          placeholder="Search..."
          className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div> */}

      {/* Right: Icons */}
      <div className="relative flex items-center gap-6  text-lg">
        {/* <FaBell className="cursor-pointer  hover:text-black" /> */}

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <FaUserCircle
            className="cursor-pointer text-purple hover:text-black"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />


          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white border rounded-md shadow-lg z-50">
              {/* <Link
                to="/admin/profile"
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                style={{ textDecoration: "none" }}
              >
                <FaUser className="text-gray-500" /> Profile
              </Link> */}

              <Link
                to="/seller/change-password"
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                style={{ textDecoration: "none" }}
              >
                <FaLock className="text-gray-500" /> Change Password
              </Link>

              <button
                onClick={() => {
                  localStorage.removeItem("accessToken");
                  localStorage.removeItem("refreshToken");
                  localStorage.removeItem("userType");
                  localStorage.removeItem("userId");

                  toast.success("Logged out successfully!");
                  setDropdownOpen(false);

                  setTimeout(() => {
                    navigate("/");
                  }, 1000);
                }}
                className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
              >
                <FaSignOutAlt className="text-red-500" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerNavbar;
