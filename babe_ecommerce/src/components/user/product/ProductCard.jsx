import React from "react";
import { FaStar, FaHeart } from "react-icons/fa";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ item }) => {
  const { post } = useApi();
  const navigate = useNavigate();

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

  return (
    <div
      className="border rounded-xl p-4 pt-8 shadow-sm hover:shadow-md transition cursor-pointer relative"
      onClick={() => navigate("/product_page", { state: { productId: item.id } })}
    >
      {/* Heart Icon */}
      <button
        onClick={(e) => addToWishList(item, e)}
        className="absolute top-0 right-1 z-10 p-1.5  shadow-sm hover:shadow-md transition"
      >
        <FaHeart className="text-red-700 text-lg" />
      </button>

      <img
        src={firstImage}
        alt={name}
        className="w-full h-52 object-cover mb-4 rounded-lg"
      />

      <h3
        className="font-medium text-gray-800 mb-1"
        style={{ fontFamily: "satosi_bold", fontSize: 20 }}
      >
        {name}
      </h3>

      <div className="flex items-center text-yellow-500 text-sm mb-1">
        {repeatRating(rating)}
        <span className="ml-1 text-gray-500">({rating})</span>
      </div>

      <div className="text-lg font-semibold text-gray-900">
        ₹{price}
        {oldPrice && (
          <span className="ml-2 text-sm line-through text-red-500">
            ₹{oldPrice}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
