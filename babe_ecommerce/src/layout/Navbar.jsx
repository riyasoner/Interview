import React, { useState } from "react";
import { FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileShopOpen, setIsMobileShopOpen] = useState(false);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-black text-white text-sm text-center py-2">
        Sign up and get 20% off on your first order.{" "}
        <a href="#" className="underline font-medium text-white">Sign Up Now</a>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-black">SHOP.CO</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10 font-medium text-gray-700">
            {/* Shop Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 hover:text-black"
              >
                Shop <IoMdArrowDropdown size={16} />
              </button>
              {isDropdownOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-md rounded-md w-40 py-2 z-10">
                  <a href="#onsale" className="block px-4 py-2 hover:bg-gray-100 " style={{textDecoration:"none",color:"#636563"}}>On Sale</a>
                  <a href="#newarrivals" className="block px-4 py-2 hover:bg-gray-100 " style={{textDecoration:"none",color:"#636563"}}>New Arrivals</a>
                  <a href="#brands" className="block px-4 py-2 hover:bg-gray-100 " style={{textDecoration:"none",color:"#636563"}}>Brands</a>
                </div>
              )}
            </div>
            <a href="#onsale" className="text-gray-700" style={{textDecoration:"none",color:"#636563"}}>On Sale</a>
            <a href="#newarrivals" className=" text-gray-700" style={{textDecoration:"none",color:"#636563"}}>New Arrivals</a>
            <a href="#brands" className=" text-gray-700 " style={{textDecoration:"none",color:"#636563"}}>Brands</a>
          </div>

          {/* Search Input (Desktop) */}
          <div className="hidden md:flex items-center bg-gray-100  rounded-4xl" style={{width:"35rem",padding:"10px"}} >
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent outline-none text-sm w-full px-2"
              
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <a href="/cart" className="text-black">
              <FaShoppingCart size={20} />
            </a>
            <a href="/profile" className="text-black">
              <FaUser size={20} />
            </a>
            {/* Hamburger Menu Icon */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white px-6 pb-6 animate-slide-down space-y-3">
            {/* Shop Dropdown */}
            <div className="border-b py-2">
              <button
                onClick={() => setIsMobileShopOpen(!isMobileShopOpen)}
                className="flex items-center justify-between w-full text-gray-800 font-medium"
              >
                Shop <IoMdArrowDropdown className={`transition-transform ${isMobileShopOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileShopOpen && (
                <div className="mt-2 ml-4 space-y-1 text-sm text-gray-600">
                  <a href="#onsale" className="block hover:text-black">On Sale</a>
                  <a href="#newarrivals" className="block hover:text-black">New Arrivals</a>
                  <a href="#brands" className="block hover:text-black">Brands</a>
                </div>
              )}
            </div>

            {/* Other Nav Links */}
            <a href="#onsale" className="block py-2 text-gray-800 font-medium border-b no-underline">On Sale</a>
            <a href="#newarrivals" className="block py-2 text-gray-800 font-medium border-b no-underline">New Arrivals</a>
            <a href="#brands" className="block py-2 text-gray-800 font-medium border-b no-underline">Brands</a>

            {/* Search Field */}
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-md mt-2">
              <FaSearch className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search for products..."
                className="bg-transparent outline-none text-sm w-full"
              />
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
