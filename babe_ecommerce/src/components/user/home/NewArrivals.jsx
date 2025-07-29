import React, { useEffect, useState } from "react";
import "../../../App.css";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useNavigate } from "react-router-dom";
import { FaCartPlus, FaHeart, FaRegHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import { FaBolt, FaShoppingCart } from "react-icons/fa";
import ProtectedRoute from "../../../layout/ProtectedRoute";

const NewArrivals = () => {
  const [newArrivalProducts, setNewArrivalProducts] = useState([]);
  const [topSellingProducts, setTopSellingProducts] = useState([]);
  const { get, post } = useApi();
  const navigate = useNavigate();
  const [wishlistIds, setWishlistIds] = useState([]);
  const [quantity,setQuantity]=useState(1)
    const userId = localStorage.getItem("userId");
   


  useEffect(() => {
    const fetchProducts = async () => {
      try {
      

        const newRes = await get(endpoints.getNewArrivalProducts);
       setNewArrivalProducts((newRes.products || []).slice(0, 4));

        const topRes = await get(endpoints.getOnSaleProducts);
         setTopSellingProducts((topRes.products || []).slice(0, 4));

        const wishlistRes = await get(`${endpoints.getWishlistByUser}/${userId}`);
        setWishlistIds(wishlistRes.data?.map((item) => item.productId) || []);

      } catch (err) {
        console.error("Error fetching products:", err.message);
      }
    };
    fetchProducts();
  }, []);

  const toggleWishlist = async (product, e) => {
    e.stopPropagation();
    const userId = localStorage.getItem("userId");

    const payload = {
      userId,
      productId: product.id,
    };

    try {
      if (wishlistIds.includes(product.id)) {
        // remove from wishlist
        const response = await post(endpoints.removeFromWishlist, payload);
        toast.success(response.message || "Removed from wishlist");
        setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      } else {
        // add to wishlist
        const response = await post(endpoints.addToWishlist, payload);
        toast.success(response.message || "Added to wishlist");
        setWishlistIds((prev) => [...prev, product.id]);
      }
    } catch (error) {
      console.log("Wishlist toggle error:", error.message);
    }
  };

const addToCart = async (product) => {
  if (!userId) {
    toast.error("Please login to add items to cart");
    navigate("/login"); 
    return;
  }

  const payload = {
    userId: userId,
    productId: product.id,
    quantity: quantity,
    variantId: product?.variants?.[0]?.id,
  };

  try {
    const res = await post(endpoints.addToCart, payload);
    toast.success(res.message || "Product Added Successfully. Go to Cart");

    // Optionally redirect to cart
    // setTimeout(() => {
    //   navigate("/cart");
    // }, 1500);
  } catch (error) {
    toast.error(error.message || "Something went wrong");
  }
};



  const getFirstImage = (product) => {
    const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;
    if (product.images?.[0]) {
      return `${baseUrl}/${product.images[0]}`;
    } else if (product.variants?.[0]?.images?.[0]) {
      return `${baseUrl}/${product.variants[0].images[0]}`;
    } else {
      return "/photo/dressStyle1.png";
    }
  };

  const getOldPrice = (p) =>
    p.discountPercent
      ? (p.price / (1 - p.discountPercent / 100)).toFixed(0)
      : null;

  const repeatRating = (rating = 4) => "⭐".repeat(Math.floor(rating));

  const ProductCard = ({ product }) => (
    <div
      className="border rounded-2xl p-4 shadow-sm hover:shadow-lg hover:scale-[1.015] transition-all duration-300 cursor-pointer relative group bg-white"
      // onClick={() =>
      //   navigate("/product_page", { state: { productId: product.id } })
      // }
    >
      {/* Wishlist Heart Button */}
      <button
        style={{ borderRadius: "50%" }}
        onClick={(e) => toggleWishlist(product, e)}
        className={`absolute right-2 top-2 z-10 p-2 rounded-full transition duration-300 ${wishlistIds.includes(product.id)
          ? "bg-red-500 text-white"
          : "bg-white text-purple"
          }`}
      >
        {wishlistIds.includes(product.id) ? (
          <FaHeart className="text-xl" />
        ) : (
          <FaRegHeart className="text-xl group-hover:scale-110 transition-transform duration-300" />
        )}
      </button>



      {/* Product Image */}
      <div className="overflow-hidden rounded-xl mb-4">
        <img
          src={getFirstImage(product)}
          alt={product.title}
          className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Title */}
      <h3
        className="font-medium text-gray-800 mb-1"
        style={{ fontSize: 20 }}
      >
        {product.title}
      </h3>

      {/* Rating */}
      {/* <div className="flex items-center text-yellow-500 text-sm mb-1">
        {repeatRating(product.rating)}
        <span className="ml-1 text-gray-500">({product.rating ?? 4})</span>
      </div> */}

      {/* Price */}
      <div className="text-lg font-semibold text-gray-900">
        ₹{product.price}
        {getOldPrice(product) && (
          <span className="ml-2 text-sm line-through text-red-500">
            ₹{getOldPrice(product)}
          </span>
        )}
      </div>

      {/* Buttons */}
      <button
        className="w-full flex items-center justify-center gap-2 mt-1 text-white font-semibold py-2 rounded-2xl button hover:bg-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
        onClick={() => {
          navigate("/product_page", { state: { productId: product.id } });
        }}
      >
        <FaBolt className="text-white" />
        Buy Now
      </button>

      <button
        className="w-full flex items-center justify-center gap-2 font-semibold py-2 mt-2 bg-black rounded-2xl text-white transition-all duration-300 shadow-md hover:shadow-lg hover:bg-gray-900"
        style={{ borderRadius: "10px" }}
        onClick={() => {
         
          addToCart(product)
          
        }}
      >
        <FaShoppingCart className="text-white"   />
        Add To Cart
      </button>
    </div>

  );

  return (
    <>
      {/* 🆕 New Arrivals */}
      <section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl font-bold mb-10 text-center"

          >
            NEW ARRIVALS
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {newArrivalProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-6">
            <p
              onClick={() => navigate("/new_arrival")}
              className="inline-block text-lg font-semibold text-purple-600 hover:text-purple-800 transition-colors duration-300 relative cursor-pointer after:block after:w-0 after:h-[2px] after:bg-purple-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              View All
            </p>
          </div>

        </div>
      </section>

      {/* 🔝 Top Selling */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl  font-bold mb-10 text-center"

          >
            TOP SELLING
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {topSellingProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-6">
            <p
              onClick={() => navigate("/on_sale")}
              className="inline-block text-lg font-semibold text-purple-600 hover:text-purple-800 transition-colors duration-300 relative cursor-pointer after:block after:w-0 after:h-[2px] after:bg-purple-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              View All
            </p>
          </div>
        </div>
      </section>

      {/* 🎽 Browse by Dress Style */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gray-200 p-12 rounded-2xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-center mb-10"

            >
              BROWSE BY DRESS STYLE
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
              {[
                { label: "Casual", span: "col-span-1", image: "/photo/casual.jpg" },
                { label: "Formal", span: "md:col-span-2", image: "/photo/formal.jpg" },
                { label: "Party", span: "md:col-span-2", image: "/photo/Party.jpg" },
                { label: "Gym", span: "col-span-1", image: "/photo/dressStyle4.png" },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`rounded-[20px] overflow-hidden shadow-sm flex items-center justify-center bg-cover bg-center h-48 sm:h-56 md:h-64 ${item.span}`}
                  style={{ backgroundImage: `url('${item.image}')` }}
                >
                  <span
                    className="p-4 text-white text-xl font-semibold bg-black/50 rounded"
                    style={{ fontFamily: "satosi_bold, sans-serif" }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NewArrivals;
