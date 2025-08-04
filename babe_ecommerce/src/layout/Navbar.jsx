import React, { useState, useRef, useEffect } from "react";
import {
  FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes,
  FaHeart, FaSignInAlt, FaBoxOpen,
  FaRegHeart,
  FaRegUser,
  FaEdit,
} from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useApi from "../hooks/useApi";
import endpoints from "../api/endpoints";
import { MdOutlineShoppingCart } from "react-icons/md";

const Navbar = () => {
  /* ---------------------- state & refs ---------------------- */
  const [categories, setCategories] = useState([]);           // ✅ live data
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeCat, setActiveCat] = useState(null);           // holds cat.id
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileShopOpen, setIsMobileShopOpen] = useState(false);
  const [openMobileCat, setOpenMobileCat] = useState(null);   // holds cat.id
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);


  const hideTimeout = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");
  const { get } = useApi();
  const userId = localStorage.getItem("userId")
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserById()
  }, [])
  const fetchUserById = async () => {
    try {
      const response = await get(`${endpoints.getUserById}/${userId}`);
      if (response.status && response.data) {
        const data = response.data;
        setUser(data);

      }
    } catch (error) {
      console.log("Error fetching user by ID:", error);
    }
  };


  const [cartCount, setCardCount] = useState(0);
  const [wishCount, setWishCount] = useState(0);

  const [keyword, setKeyword] = useState("");
  const hoverTimeout = useRef(null);
  const leaveTimeout = useRef(null);


  const handleSearchKey = (e) => {
    if (e.key === "Enter" && keyword.trim() !== "") {
      navigate(`/global-search?keyword=${encodeURIComponent(keyword)}`);
      setKeyword(""); // optional: clears input
    }
  };



  useEffect(() => {
    fetchCarts();
    fetchWishlist()
  }, []);

  // const fetchCarts = async () => {
  //    try {
  //   const guestCart=localStorage.getItem("guestCart")|| [];
  //   if(!userId){
  //     const itemCount=guestCart.length
  //     setCardCount(itemCount)
  //   }

  //     const response = await get(`${endpoints.getCartByUser}/${userId}`);
  //     const itemCount = response.data.length
  //     setCardCount(itemCount)


  //   } catch (error) {
  //     console.log("Error in fetching Cart", error);
  //   }
  // };

  const fetchCarts = async () => {
    try {
      const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];

      // Handle guest user
      if (!userId) {
        setCardCount(guestCart.length);
        return;
      }

      // Handle logged-in user
      const response = await get(`${endpoints.getCartByUser}/${userId}`);
      const itemCount = response.data.length;
      setCardCount(itemCount);

    } catch (error) {
      console.log("Error in fetching Cart", error);
    }
  };

  const fetchWishlist = async () => {
    try {
      const response = await get(`${endpoints.getWishlistByUser}/${userId}`);
      const itemCount = response.data.length
      setWishCount(itemCount)

    } catch (error) {
      console.error("Error fetching wishlist:", error.message);
    }
  };

  /* ------------------ fetch & normalise categories ------------------ */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await get(endpoints.getAllMainCategories);
        const mainCategories = (res.data || []).map((main) => ({
          id: main.id,
          name: main.name,
          slug: main.slug,
          image: main.image,
          categories: (main.categories || []).map((cat) => ({
            id: cat.id,
            name: cat.name,
            slug: cat.slug,
            subCategories: (cat.subCategories || []).map((sub) => ({
              id: sub.id,
              name: sub.name,
              slug: sub.slug,
            })),
          })),
        }));
        setCategories(mainCategories);
      } catch (err) {
        console.error("Error fetching categories", err);
      }
    };

    fetchCategories();
  }, []);



  // ⬅︎ only once on mount



  /* ---------------- dropdown delay helpers ---------------- */
  const handleMouseEnter = () => {
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hideTimeout.current = setTimeout(() => {
      setIsDropdownOpen(false);
      setActiveCat(null);
    }, 1500);
  };

  useEffect(() => () => clearTimeout(hideTimeout.current), []);

  /* ------------- close profile dropdown on outside‑click ------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ========================================================= */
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
        <div className="max-w-8xl mx-auto px-4 py-4 flex items-center  justify-between">
          {/* Logo */}
          <div
            className="text-2xl font-bold nav-text  cursor-pointer"
            onClick={() => navigate("/")}
          >
            Bab {/* <img src="/image.png" className="h-10 w-10"/> */}
          </div>

          {/* ------------ desktop links ------------ */}
          <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
            <NavLink
              to="/"
              style={{ textDecoration: "none" }}
              className={({ isActive }) =>
                `  ${isActive ? " text-gray" : "text-gray"}`
              }
            >
              Home
            </NavLink>



            {categories.map((main) => (
              <div
                key={main.id}
                className="relative group"
                onMouseEnter={() => {
                  clearTimeout(leaveTimeout.current);
                  hoverTimeout.current = setTimeout(() => {
                    setHoveredCategory(main.id);
                  }, 200);
                }}
                onMouseLeave={() => {
                  clearTimeout(hoverTimeout.current);
                  leaveTimeout.current = setTimeout(() => {
                    setHoveredCategory(null);
                  }, 200);
                }}
              >
                {/* MAIN CATEGORY - Clickable */}
                <NavLink
                  to="/product_list"
                  state={{ mainCategoryId: main.id }}
                  className="px-4 py-2 no-underline text-gray font-semibold text-gray-800 hover:text-pink-600"

                  
                >
                  {main.name}
                </NavLink>

                {/* DROPDOWN MENU */}
                {hoveredCategory === main.id && (
               <div className="absolute left-0 top-12 bg-white shadow-2xl z-50 rounded-sm py-6 px-8 w-max max-w-[90vw]">

                    <div className="grid grid-cols-4 gap-8">
                      {main.categories.map((cat) => (
                        <div key={cat.id}>
                          {/* CATEGORY - Clickable */}
                          <Link
                            to="/product_list"
                            state={{ categoryId: cat.id }}
                            className="text-purple no-underline font-bold text-sm mb-3 inline-block hover:underline"
                          >
                            {cat.name}
                          </Link>
                          <ul className="space-y-1 mt-2 px-0">
                            {cat.subCategories.map((sub) => (
                              <li key={sub.id}>
                                {/* SUBCATEGORY - Clickable */}
                                <Link
                                  to="/product_list"
                                  state={{ categoryId: cat.id, subCategoryId: sub.id }}
                                  className="text-sm no-underline text-gray hover:text-pink-600 transition-all"
                                >
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}






          </div>

          {/* ------------ desktop search ------------ */}
          <div className="hidden md:flex items-center border  bg-gray-100 rounded-4xl" style={{ width: "38rem", padding: "10px" }}>
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent outline-none  text-sm w-full px-2"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={handleSearchKey}
            />

          </div>

          {/* ------------ icons & profile ------------ */}
          <div className="flex items-center nav-text gap-4">
            <div className="relative" ref={profileRef}>
              <button onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)} className="nav-text-bg p-2 rounded-full text-white" style={{ borderRadius: "50%" }}>
                <FaRegUser size={20} />
              </button>

              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border  rounded-lg shadow-lg z-50">
                  <ul className="py-2 text-sm text-gray-700">
                    {!token ? (
                      <>


                        <li
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            navigate("/signup")
                          }}
                          className=" py-2 hover:bg-gray-100 nav-text cursor-pointer flex items-center gap-2"
                        >
                          <FaSignInAlt /> Signup
                        </li>
                        <li
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            if (token) { localStorage.clear(); toast.success("Logout Successfully"); navigate("/signup"); }
                            else navigate("/login");
                          }}
                          className=" py-2 hover:bg-gray-100 nav-text cursor-pointer flex items-center gap-2"
                        >
                          <FaSignInAlt /> {token ? "Logout" : "Login"}
                        </li>
                      </>
                    ) : (<>
                      <p>Hello, {user?.fullName}<br />
                        {user?.phoneNo}
                      </p>

                      <hr />
                      <li onClick={() => { setIsProfileDropdownOpen(false); navigate("/cart"); }}
                        className=" py-2 nav-text hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                        <MdOutlineShoppingCart /> Cart
                      </li>
                      <li onClick={() => { setIsProfileDropdownOpen(false); navigate("/wishlist"); }}
                        className=" py-2 nav-text hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                        <FaHeart /> Wishlist
                      </li>

                      <li onClick={() => { setIsProfileDropdownOpen(false); navigate("/profile"); }}
                        className=" py-2 nav-text hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                        <FaUser /> Profile
                      </li>
                      <li onClick={() => { setIsProfileDropdownOpen(false); navigate("/myorder"); }}
                        className=" py-2 nav-text hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                        <FaBoxOpen /> My Order
                      </li>
                      <hr />
                      <li onClick={() => { setIsProfileDropdownOpen(false); navigate("/profile", { state: { activeTab: "edit" } }); }}
                        className=" py-2 nav-text hover:bg-gray-100 cursor-pointer flex items-center gap-2">
                        <FaEdit /> Edit Profile
                      </li>
                      <li
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          if (token) { localStorage.clear(); toast.success("Logout Successfully"); navigate("/"); }
                          else navigate("/login");
                        }}
                        className=" py-2 hover:bg-gray-100 nav-text cursor-pointer flex items-center gap-2"
                      >
                        <FaSignInAlt /> {token ? "Logout" : "Login"}
                      </li>
                    </>)}


                  </ul>
                </div>
              )}
            </div>
            <Link to="/wishlist" className="relative p-2 rounded-full nav-text-bg text-white">
              <FaRegHeart size={20} />
              {/* wistlist count */}

            </Link>
            <Link to="/cart" className="relative p-2 rounded-full nav-text-bg text-white">
              <MdOutlineShoppingCart size={20} />

              {/* Badge */}
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>



            {/* Hamburger */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-700">
              {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>

        {/* ------------------ MOBILE MENU ------------------ */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white px-6 pb-6 animate-slide-down space-y-3">
            {/* Home Link */}
            <Link to="/" className="block py-2 text-gray font-medium border-b">Home</Link>

            {/* Categories with Subcategories */}
            {categories.map((cat) => (
              <div key={cat.id} className="border-b py-2">
                <div
                  onClick={() => {
                    setOpenMobileCat(openMobileCat === cat.id ? null : cat.id);
                    setActiveCategoryId(cat.id);
                    navigate("/product_list", { state: { categoryId: cat.id } });
                  }}
                  className="flex items-center justify-between w-full text-gray-800 font-medium cursor-pointer"
                >
                  {cat.name}
                  <IoMdArrowDropdown className={`transition-transform ${openMobileCat === cat.id ? "rotate-180" : ""}`} />
                </div>

                {openMobileCat === cat.id && cat.subs?.length > 0 && (
                  <ul className="ml-4 mt-2 space-y-1 text-sm text-gray-600">
                    {cat.subs.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          to="/product_list"
                          state={{ categoryId: sub.id }}
                          className="block text-gray hover:text-black"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Search Bar */}
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded-md mt-2">
              <FaSearch className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search for products..."
                className="bg-transparent outline-none text-sm w-full"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={handleSearchKey}
              />
            </div>

            {/* Wishlist & Cart */}
            {/* <div className="flex items-center justify-start gap-6 mt-4">
              <Link to="/wishlist" className="relative p-2 rounded-full nav-text-bg text-white">
                <FaRegHeart size={20} />
              </Link>
              <Link to="/cart" className="relative p-2 rounded-full nav-text-bg text-white">
                <MdOutlineShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div> */}

            {/* Profile Options */}
            {/* <div className="mt-4 border-t pt-4">
              {!token ? (
                <>
                  <div
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/signup");
                    }}
                    className="flex items-center gap-2 py-2 nav-text cursor-pointer hover:bg-gray-100"
                  >
                    <FaSignInAlt /> Signup
                  </div>
                  <div
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/login");
                    }}
                    className="flex items-center gap-2 py-2 nav-text cursor-pointer hover:bg-gray-100"
                  >
                    <FaSignInAlt /> Login
                  </div>
                </>
              ) : (
                <>
                  <div
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      localStorage.clear();
                      toast.success("Logout Successfully");
                      navigate("/");
                    }}
                    className="flex items-center gap-2 py-2 nav-text cursor-pointer hover:bg-gray-100"
                  >
                    <FaSignInAlt /> Logout
                  </div>
                  <div
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/profile");
                    }}
                    className="flex items-center gap-2 py-2 nav-text cursor-pointer hover:bg-gray-100"
                  >
                    <FaUser /> Profile
                  </div>
                  <div
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/myorder");
                    }}
                    className="flex items-center gap-2 py-2 nav-text cursor-pointer hover:bg-gray-100"
                  >
                    <FaBoxOpen /> My Order
                  </div>
                </>
              )}
            </div> */}
          </div>

        )}
      </nav>
    </>
  );
};

export default Navbar;
