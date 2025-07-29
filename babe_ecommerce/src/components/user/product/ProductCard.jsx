import React, { useEffect, useState } from "react";
import { FaStar, FaHeart, FaShoppingCart, FaBolt, FaRegHeart } from "react-icons/fa";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ item }) => {
  const { post, get } = useApi();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId")
  const [wishlistIds, setWishlistIds] = useState([]);
  const [quantity, setQuantity] = useState(1)
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const wishlistRes = await get(`${endpoints.getWishlistByUser}/${userId}`);
        setWishlistIds(wishlistRes.data?.map((item) => item.productId) || []);

      } catch (error) {
        console.log("Error", error)
      }
    }
    fetchProduct()
  }, [])

  const addToWishList = async (product, e) => {
    e.stopPropagation();
    const payload = {
      userId: localStorage.getItem("userId"),
      productId: product.id,
    };
    try {
      const response = await post(endpoints.addToWishlist, payload);
      toast.success(response.message || "Added to wishlist");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  // Derived values
  const firstImage = item?.variants?.[0]?.images?.[0] || item?.images?.[0];
  const name = item?.title || "Product Name";
  const rating = item?.rating || 4.5;
  const price = item?.variants?.[0]?.price || item?.price || 0;
  const discountPercent =
    item?.variants?.[0]?.discountPercent || item?.discountPercent || 0;
  const oldPrice =
    discountPercent > 0
      ? (price / (1 - discountPercent / 100)).toFixed(2)
      : null;

  const repeatRating = (rating = 4) => {
    const filledStars = Math.floor(rating);
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        className={i < filledStars ? "text-yellow-400" : "text-gray-300"}
      />
    ));
  };

 const addToCart = async (product) => {
  if (!userId) {
    toast.error("Please login to add items to cart");
    navigate("/login"); // login page pe bhej do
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

  return (
    <div
      className="border rounded-xl p-4 pt-8 shadow-sm hover:shadow-md transition cursor-pointer relative"
    // onClick={() => navigate("/product_page", { state: { productId: item.id } })}
    >
      {/* Heart Icon */}
      <button
        style={{ borderRadius: "50%" }}
        onClick={(e) => toggleWishlist(item, e)}
        className={`absolute right-2 top-2 z-10 p-2 rounded-full transition duration-300 ${wishlistIds.includes(item.id)
          ? "bg-red-500 text-white"
          : "bg-white text-purple"
          }`}
      >
        {wishlistIds.includes(item.id) ? (
          <FaHeart className="text-xl" />
        ) : (
          <FaRegHeart className="text-xl group-hover:scale-110 transition-transform duration-300" />
        )}
      </button>


      <img
        src={firstImage}
        alt={name}
        className="w-full h-52 object-cover mb-4 rounded-lg"
      />

      <h3
        className="font-medium text-gray-800 mb-1"
        style={{  fontSize: 20 }}
      >
        {name}
      </h3>

      {/* <div className="flex items-center text-yellow-500 text-sm mb-1">
        {repeatRating(rating)}
        <span className="ml-1 text-gray-500">({rating})</span>
      </div> */}

      <div className="text-lg font-semibold text-gray-900">
        ₹{price}
        {oldPrice && (
          <span className="ml-2 text-sm line-through text-red-500">
            ₹{oldPrice}
          </span>
        )}
        <button
          className="w-full flex items-center justify-center gap-2 mt-1 text-white font-semibold py-2 rounded-2xl button hover:bg-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
          onClick={() => {
            navigate("/product_page", { state: { productId: item.id } });
          }}
        >
          <FaBolt className="text-white" />
          Buy Now
        </button>
        <button
          className="w-full flex items-center justify-center gap-2 font-semibold py-2 mt-2 bg-black rounded-2xl text-white transition-all duration-300 shadow-md hover:shadow-lg hover:bg-gray-900"
          style={{ borderRadius: "10px" }}
          onClick={() => {

            addToCart(item)

          }}
        >
          <FaShoppingCart className="text-white" />
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
