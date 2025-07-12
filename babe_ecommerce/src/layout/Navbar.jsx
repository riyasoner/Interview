// import React, { useState, useRef, useEffect } from "react";
// import {
//   FaShoppingCart,
//   FaUser,
//   FaSearch,
//   FaBars,
//   FaTimes,
//   FaHeart,
// } from "react-icons/fa";
// import { FaSignInAlt, FaBoxOpen } from "react-icons/fa";
// import { IoMdArrowDropdown } from "react-icons/io";
// import { NavLink, Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("accessToken")
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isMobileShopOpen, setIsMobileShopOpen] = useState(false);
//   const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
//   const profileRef = useRef(null);

//   // Close profile dropdown on outside click
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (profileRef.current && !profileRef.current.contains(e.target)) {
//         setIsProfileDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <>
//       {/* Top Announcement Bar */}
//       <div className="bg-black text-white text-sm text-center py-2">
//         Sign up and get 20% off on your first order.{" "}
//         <Link to="/signup" className="underline font-medium text-white">
//           Sign Up Now
//         </Link>
//       </div>

//       {/* Main Navbar */}
//       <nav className="bg-white shadow-md sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
//           {/* Logo */}
//           <div
//             className="text-2xl font-bold text-black cursor-pointer"
//             onClick={() => {
//               navigate("/");
//             }}
//           >
//             SHOP.CO
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
//             <NavLink
//               to="/"
//               className={({ isActive }) =>
//                 `pb-1 ${isActive ? "border-b-2 border-black text-black" : "text-gray-700"
//                 }`
//               }
//               style={{ textDecoration: "none", color: "grey" }}
//             >
//               Home
//             </NavLink>

//             {/* Shop Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                 className="flex items-center gap-1 hover:text-black"
//               >
//                 Shop <IoMdArrowDropdown size={16} />
//               </button>
//               {isDropdownOpen && (
//                 <div className="absolute top-8 left-0 bg-white shadow-md rounded-md w-40 py-2 z-10">
//                   <NavLink
//                     to="/on_sale"
//                     className="block px-4 py-2 hover:bg-gray-100 text-gray"
//                     style={{ textDecoration: "none" }}
//                   >
//                     On Sale
//                   </NavLink>
//                   <NavLink
//                     to="/user/new_arrival"
//                     className="block px-4 py-2 hover:bg-gray-100 text-gray"
//                     style={{ textDecoration: "none" }}
//                   >
//                     New Arrivals
//                   </NavLink>
//                   <NavLink
//                     to="/product_list"
//                     className="block px-4 py-2 hover:bg-gray-100 text-gray"
//                     style={{ textDecoration: "none"}}
//                   >
//                     Brands
//                   </NavLink>
//                 </div>
//               )}
//             </div>

//             <NavLink
//               to="/on_sale"
//               className={({ isActive }) =>
//                 `pb-1 ${isActive ? "border-b-2 border-black text-black" : "text-gray-700"
//                 }`
//               }
//               style={{ textDecoration: "none", color: "grey"}}
//             >
//               On Sale
//             </NavLink>

//             <NavLink
//               to="/new_arrival"
//               className={({ isActive }) =>
//                 `pb-1 ${isActive ? "border-b-2 border-black text-black" : "text-gray-700"
//                 }`
//               }
//               style={{ textDecoration: "none", color: "grey" }}
//             >
//               New Arrivals
//             </NavLink>

//             <NavLink
//               to="/product_list"
//               className={({ isActive }) =>
//                 `pb-1 ${isActive ? "border-b-2 border-black text-black" : "text-gray-700"
//                 }`
//               }
//               style={{ textDecoration: "none", color: "grey" }}
//             >
//               Brands
//             </NavLink>
//           </div>

//           {/* Search Input (Desktop) */}
//           <div
//             className="hidden md:flex items-center bg-gray-100 rounded-4xl"
//             style={{ width: "35rem", padding: "10px" }}
//           >
//             <FaSearch className="text-gray-500 mr-2" />
//             <input
//               type="text"
//               placeholder="Search for products..."
//               className="bg-transparent outline-none text-sm w-full px-2"
//             />
//           </div>

//           {/* Icons */}
//           <div className="flex items-center gap-4 relative">
//             <Link to="/wishlist" className="text-black">
//               <FaHeart size={20} />
//             </Link>
//             <Link to="/cart" className="text-black">
//               <FaShoppingCart size={20} />
//             </Link>

//             {/* Profile Dropdown */}
//             <div className="relative" ref={profileRef}>
//               <button
//                 onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
//                 className="text-black"
//               >
//                 <FaUser size={20} />
//               </button>
//               {isProfileDropdownOpen && (
//                 <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50">
//                   <ul className="py-2 text-sm text-gray-700">
//                     <li
//                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//                       onClick={() => {
//                         setIsProfileDropdownOpen(false);

//                         if (token) {
//                           // Logout logic
//                           localStorage.removeItem("accessToken");
//                           localStorage.removeItem("refreshToken");
//                           localStorage.removeItem("userType");
//                           localStorage.removeItem("userId"); // Clear token
//                           toast.success("logout Successfully")
//                           navigate("/"); // Redirect to login after logout
//                         } else {
//                           navigate("/login"); // Go to login page
//                         }
//                       }}
//                     >
//                       <FaSignInAlt className="text-gray-600" /> {token ? "Logout" : "Login"}
//                     </li>
//                     <li
//                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//                       onClick={() => {
//                         setIsProfileDropdownOpen(false);
//                         navigate("/profile");
//                       }}
//                     >
//                       <FaUser className="text-gray-600" /> Profile
//                     </li>
//                     <li
//                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
//                       onClick={() => {
//                         setIsProfileDropdownOpen(false);
//                         navigate("/user/myorder");
//                       }}
//                     >
//                       <FaBoxOpen className="text-gray-600" /> My Order
//                     </li>
//                   </ul>
//                 </div>
//               )}
//             </div>

//             {/* Hamburger Menu Icon */}
//             <button
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className="md:hidden text-gray-700"
//             >
//               {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div className="md:hidden bg-white px-6 pb-6 animate-slide-down space-y-3">
//             {/* Shop Dropdown */}
//             <div className="border-b py-2">
//               <button
//                 onClick={() => setIsMobileShopOpen(!isMobileShopOpen)}
//                 className="flex items-center justify-between w-full text-gray-800 font-medium"
//               >
//                 Shop{" "}
//                 <IoMdArrowDropdown
//                   className={`transition-transform ${isMobileShopOpen ? "rotate-180" : ""
//                     }`}
//                 />
//               </button>
//               {isMobileShopOpen && (
//                 <div className="mt-2 ml-4 space-y-1 text-sm text-gray-600">
//                   <Link
//                     to="/on_sale"
//                     className="block hover:text-black"
//                     style={{ textDecoration: "none", color: "grey" }}
//                   >
//                     On Sale
//                   </Link>
//                   <Link
//                     to="/new_arrival"
//                     className="block hover:text-black"
//                     style={{ textDecoration: "none", color: "grey" }}
//                   >
//                     New Arrivals
//                   </Link>
//                   <Link
//                     to="/product_list"
//                     className="block hover:text-black"
//                     style={{ textDecoration: "none", color: "grey" }}
//                   >
//                     Brands
//                   </Link>
//                 </div>
//               )}
//             </div>

//             {/* Other Nav Links */}
//             <Link
//               to="/on_sale"
//               className="block py-2 text-gray-800 font-medium border-b no-underline"
//               style={{ textDecoration: "none", color: "grey" }}
//             >
//               On Sale
//             </Link>
//             <Link
//               to="/new_arrival"
//               className="block py-2 text-gray-800 font-medium border-b no-underline"
//               style={{ textDecoration: "none", color: "grey" }}
//             >
//               New Arrivals
//             </Link>
//             <Link
//               to="/product_list"
//               className="block py-2 text-gray-800 font-medium border-b no-underline"
//               style={{ textDecoration: "none", color: "grey" }}
//             >
//               Brands
//             </Link>

//             {/* Search Field */}
//             <div className="flex items-center bg-gray-100 px-3 py-2 rounded-md mt-2">
//               <FaSearch className="text-gray-500 mr-2" />
//               <input
//                 type="text"
//                 placeholder="Search for products..."
//                 className="bg-transparent outline-none text-sm w-full"
//               />
//             </div>
//           </div>
//         )}
//       </nav>
//     </>
//   );
// };

// export default Navbar;


import React, { useState, useRef, useEffect } from "react";
import {
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaBars,
  FaTimes,
  FaHeart,
  FaSignInAlt,
  FaBoxOpen,
} from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const categories = [
  {
    name: "Men",
    path: "/products/men",
    subs: [
      { name: "T‑Shirts", path: "/products/men/tshirts" },
      { name: "Shirts", path: "/products/men/shirts" },
      { name: "Jeans", path: "/products/men/jeans" },
    ],
  },
  {
    name: "Women",
    path: "/products/women",
    subs: [
      { name: "Dresses", path: "/products/women/dresses" },
      { name: "Tops", path: "/products/women/tops" },
      { name: "Skirts", path: "/products/women/skirts" },
    ],
  },
  {
    name: "Kids",
    path: "/products/kids",
    subs: [
      { name: "T‑Shirts", path: "/products/kids/tshirts" },
      { name: "Shorts", path: "/products/kids/shorts" },
    ],
  },
];

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");

  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); 
  const [activeCat, setActiveCat] = useState(null);           
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileShopOpen, setIsMobileShopOpen] = useState(false);
  const [openMobileCat, setOpenMobileCat] = useState(null);   
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);


  const profileRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <>
      {/* Announcement bar */}
      <div className="bg-black text-white text-sm text-center py-2">
        Sign up and get 20% off on your first order.&nbsp;
        <Link to="/signup" className="underline font-medium text-white">
          Sign Up Now
        </Link>
      </div>

      {/* NAVBAR */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div
            className="text-2xl font-bold text-black cursor-pointer"
            onClick={() => navigate("/")}
          >
            SHOP.CO
          </div>

          {/* ─────────────────── DESKTOP LINKS ─────────────────── */}
          <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
            <NavLink
            style={{textDecoration:"none"}}
              to="/"
              className={({ isActive }) =>
                `pb-1 ${isActive ? "border-b-2 border-black text-black " : "text-gray"}`
              }
            >
              Home
            </NavLink>

            {/* SHOP (desktop) */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => {
                setIsDropdownOpen(false);
                setActiveCat(null);
              }}
            >
              <button className="flex items-center gap-1 hover:text-black">
                Shop <IoMdArrowDropdown size={16} />
              </button>

              {isDropdownOpen && (
                <div className="absolute mt-2 top-8 left-0 bg-white  shadow-md rounded-md w-44 py-2 z-50">
             
                  <div className="h-px bg-gray-200 my-2" />

                  {/* Dynamic categories */}
                  {categories.map((cat) => (
                    <div
                      key={cat.name}
                      className="relative"
                      onMouseEnter={() => setActiveCat(cat.name)}
                    >
                      <NavLink
                        to={cat.path}
                        className="block px-4 py-2 text-gray hover:bg-gray-100 flex justify-between items-center" style={{textDecoration:"none"}}
                      >
                        {cat.name} <span>&gt;</span>
                      </NavLink>

                      {/* SUB‑MENU */}
                      {activeCat === cat.name && (
                        <ul className="absolute top-0 mt-2 left-full w-44 ml-0 bg-white border rounded-md shadow-md">
                          {cat.subs.map((sub) => (
                            <li key={sub.name}>
                              <NavLink
                                to={sub.path}
                                className="block px-4 py-2 text-gray hover:bg-gray-100 whitespace-nowrap"  style={{textDecoration:"none"}}
                              >
                                {sub.name}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Direct links */}
            <NavLink to="/on_sale" className="pb-1 text-gray"  style={{textDecoration:"none"}}>
              On&nbsp;Sale
            </NavLink>
            <NavLink to="/new_arrival" className="pb-1 text-gray"  style={{textDecoration:"none"}}>
              New Arrivals
            </NavLink>
            <NavLink to="/product_list" className="pb-1 text-gray"  style={{textDecoration:"none"}}>
              Brands
            </NavLink>
          </div>

          {/* Search (desktop) */}
          <div
            className="hidden md:flex items-center bg-gray-100 rounded-4xl"
            style={{ width: "35rem", padding: "10px" }}
          >
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent outline-none text-sm w-full px-2"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 relative">
            <Link to="/wishlist" className="text-black">
              <FaHeart size={20} />
            </Link>
            <Link to="/cart" className="text-black">
              <FaShoppingCart size={20} />
            </Link>

            {/* Profile dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="text-black"
              >
                <FaUser size={20} />
              </button>
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50">
                  <ul className="py-2 text-sm text-gray-700">
                    <li
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        if (token) {
                          localStorage.clear();
                          toast.success("Logout Successfully");
                          navigate("/");
                        } else navigate("/login");
                      }}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                    >
                      <FaSignInAlt /> {token ? "Logout" : "Login"}
                    </li>
                    <li
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        navigate("/profile");
                      }}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                    >
                      <FaUser /> Profile
                    </li>
                    <li
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        navigate("/user/myorder");
                      }}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                    >
                      <FaBoxOpen /> My Order
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>

        {/* ─────────────────── MOBILE MENU ─────────────────── */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white px-6 pb-6 animate-slide-down space-y-3">
            {/* Shop accordion */}
            <div className="border-b py-2">
              <button
                onClick={() => setIsMobileShopOpen(!isMobileShopOpen)}
                className="flex items-center justify-between w-full text-gray-800 font-medium"
              >
                Shop{" "}
                <IoMdArrowDropdown
                  className={`transition-transform ${isMobileShopOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isMobileShopOpen && (
                <div className="mt-2 ml-4 space-y-1 text-sm text-gray-600" >
                  {/* Static links */}
                 

                  {/* Categories accordion */}
                  {categories.map((cat) => (
                    <div key={cat.name}>
                      <button
                        onClick={() =>
                          setOpenMobileCat(openMobileCat === cat.name ? null : cat.name)
                        }
                        className="flex items-center justify-between w-full mt-2"
                      >
                        {cat.name}
                        <IoMdArrowDropdown
                          className={`transition-transform ${
                            openMobileCat === cat.name ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {openMobileCat === cat.name && (
                        <ul className="ml-4 mt-1 space-y-1">
                          {cat.subs.map((sub) => (
                            <li key={sub.name}>
                              <Link to={sub.path} className="block text-gray hover:text-black"  style={{textDecoration:"none"}}>
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Direct links */}
            <Link to="/on_sale" className="block py-2 text-gray font-medium border-b "  style={{textDecoration:"none"}}>
              On Sale
            </Link>
            <Link to="/new_arrival" className="block py-2 text-gray font-medium border-b"  style={{textDecoration:"none"}}>
              New Arrivals
            </Link>
            <Link to="/product_list" className="block py-2 text-gray font-medium border-b"  style={{textDecoration:"none"}}>
              Brands
            </Link>

            {/* Search */}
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
