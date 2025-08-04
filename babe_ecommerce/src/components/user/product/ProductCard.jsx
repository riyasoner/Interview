import React, { useEffect, useState } from "react";
import { FaStar, FaHeart, FaShoppingCart, FaBolt, FaRegHeart, FaTimesCircle } from "react-icons/fa";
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

  const [cartItems, setCartItems] = useState([]);
  const [finalTotal, setFinalTotal] = useState(0);
  const [baseTotal, setBaseTotal] = useState(0);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState("");

  useEffect(() => {
    fetchCarts();
  }, []);

  const fetchCarts = async () => {
    try {
      const response = await get(`${endpoints.getCartByUser}/${userId}`);
      setCartItems(response.data || []);
    } catch (error) {
      console.log("Error in fetching Cart", error);
    }
  };

  useEffect(() => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.quantity * item.priceAtTheTime,
      0
    );
    const discount = cartItems.reduce((sum, item) => {
      const pct = item.cartProduct?.discountPercent || 0;
      return sum + item.quantity * item.priceAtTheTime * (pct / 100);
    }, 0);
    const total = subtotal - discount;

    setBaseTotal(total);

    if (couponDiscount === 0) {
      setFinalTotal(total);
    }
  }, [cartItems]);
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

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (userId) {
      syncGuestCartToUserCart(userId);
    }
  }, []);




  const addToCart = async (product) => {
    if (!userId) {
      const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];

      const existing = guestCart.find(
        (i) => i.id === product.id && i.variantId === product?.variants?.[0]?.id,
      );

      if (existing) {
        existing.quantity += product.quantity;
      } else {
        guestCart.push(product);
      }

      localStorage.setItem("guestCart", JSON.stringify(guestCart));
      toast.success("Added to cart");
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


    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };


  const syncGuestCartToUserCart = async (userId) => {
    const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];

    if (guestCart.length === 0) return;

    // Prepare the payload for /ecommerce/cartSync
    const payload = {
      userId: userId,
      cartItems: guestCart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        variantId: item.variantId || item?.variants?.[0]?.id,
        priceAtTheTime: item.variants?.[0]?.price
      })),
    };

    try {
      const res = await post(endpoints.cartSync, payload);
      localStorage.removeItem("guestCart");
      toast.success(res.message || "Guest cart synced to your account");
    } catch (error) {
      toast.error(error.message || "Failed to sync cart items");
    }
  };

  const buyNow = async (product) => {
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
      await post(endpoints.addToCart, payload);

      // 🟡 Re-fetch cart to get updated data
      const response = await get(`${endpoints.getCartByUser}/${userId}`);
      const updatedCartItems = response.data || [];

      // 🟡 Recalculate total and discount
      const newSubtotal = updatedCartItems.reduce(
        (sum, item) => sum + item.quantity * item.priceAtTheTime,
        0
      );

      const newDiscount = updatedCartItems.reduce((sum, item) => {
        const pct = item.cartProduct?.discountPercent || 0;
        return sum + item.quantity * item.priceAtTheTime * (pct / 100);
      }, 0);

      const newFinalTotal = newSubtotal - newDiscount;

      // 🟢 Navigate after everything is ready
      navigate("/checkout", {
        state: {
          cartItems: updatedCartItems,
          finalTotal: newFinalTotal,
          discount: newDiscount,
          couponDiscount,
          couponCode,
        },
      });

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
    // <div
    //   className="border rounded-xl p-4 pt-8 shadow-sm hover:shadow-md transition cursor-pointer relative"
    //   onClick={() => navigate("/product_page", { state: { productId: item.id } })}
    // >
    //   {/* Heart Icon */}
    //   <button
    //     style={{ borderRadius: "50%" }}
    //     onClick={(e) => toggleWishlist(item, e)}
    //     className={`absolute right-2 top-2 z-10 p-2 rounded-full transition duration-300 ${wishlistIds.includes(item.id)
    //       ? "bg-red-500 text-white"
    //       : "bg-white text-purple"
    //       }`}
    //   >
    //     {wishlistIds.includes(item.id) ? (
    //       <FaHeart className="text-xl" />
    //     ) : (
    //       <FaRegHeart className="text-xl group-hover:scale-110 transition-transform duration-300" />
    //     )}
    //   </button>


    // <img
    //   src={firstImage}
    //   alt={name}
    //   className="w-full h-52 object-cover mb-4 rounded-lg"
    // />

    //   <h3
    //     className="font-medium text-gray-800 mb-1"
    //     style={{ fontSize: 20 }}
    //   >
    //     {name}
    //   </h3>


    //   <div className="text-lg font-semibold text-gray-900">
    // ₹{price}
    // {oldPrice && (
    //   <span className="ml-2 text-sm line-through text-red-500">
    //     ₹{oldPrice}
    //   </span>
    //     )}
    // <button
    //   style={{ borderRadius: "10px" }}
    //   className={`w-full flex items-center justify-center gap-2 mt-1 font-semibold py-2 rounded-2xl transition-all duration-300 shadow-md ${item?.stock === 0 || item?.variants?.some(variant => variant.stock === 0)
    //     ? "bg-gray-400 cursor-not-allowed text-white"
    //     : "text-white button hover:bg-purple-700 hover:shadow-lg"
    //     }`}
    //   disabled={item?.stock === 0 || item?.variants?.some(variant => variant.stock === 0)}
    //   onClick={() => {
    //     if (
    //       item?.stock === 0 ||
    //       item?.variants?.some(variant => variant.stock === 0)
    //     )
    //       return;
    //     navigate(buyNow(item));
    //   }}
    // >
    //   <FaBolt className="text-white" />
    //   Buy Now
    // </button>
    // <button
    //   className="w-full flex items-center justify-center gap-2 font-semibold py-2 mt-2 bg-black rounded-2xl text-white transition-all duration-300 shadow-md hover:shadow-lg hover:bg-gray-900"
    //   style={{ borderRadius: "10px" }}
    //   onClick={() => {

    //     addToCart(item)

    //   }}
    // >
    //   <FaShoppingCart className="text-white" />
    //   Add To Cart
    // </button>
    //   </div>
    // </div>


    <div
      className="product-card"
      onClick={() =>
        navigate("/product_page", { state: { productId: product.id } })
      }
    >
      {/* Wishlist Heart Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (!userId) {

            return toast.error("Please login to add products to wishlist!")
          }
          toggleWishlist(product, e)
        }}
        className={`wishlist-button ${wishlistIds.includes(item.id)
          ? "active-wishlist"
          : ""
          }`}
      >
        {wishlistIds.includes(item.id) ? (
          <FaHeart className="text-xl" />
        ) : (
          <FaRegHeart className="text-xl" />
        )}
      </button>

      {/* Card content */}
      <div className="card-content">
        <div className="product-image">
          <img
            src={firstImage}
            alt={name}
            className="w-full h-52 object-cover mb-4 rounded-lg"
          />

        </div>
        <h3>{item.title}</h3>
        <div className="price">
          ₹{price}
          {oldPrice && (
            <span className="ml-2 text-sm line-through text-red-500">
              ₹{oldPrice}
            </span>
          )}
        </div>
        {(item?.stock === 0 ||
          item?.variants?.some((v) => v.stock === 0)) && (
            <span className="out-of-stock f" style={{ fontStyle: "italic", fontSize: "12px" }}>Out Of Stock</span>
          )}
        {/* Buy Now button */}
        <button
          className={`buy-now-btn ${item?.stock === 0 ||
            item?.variants?.some((v) => v.stock === 0)
            ? "disabled"
            : ""
            }`}
          onClick={(e) => {
            e.stopPropagation();
            if (!userId) {
              return navigate("/login")
            }
            if (
              item?.stock === 0 ||
              item?.variants?.some((v) => v.stock === 0)
            )
              return;
            navigate(buyNow(item));
          }}
        >
          {(item?.stock === 0 ||
            item?.variants?.some((v) => v.stock === 0)) ? (<>
              <FaTimesCircle className="inline-block mr-1 text-red-600" />
              Out Of Stock
            </>) : <>
            <FaBolt className="inline-block mr-1" />
            Buy Now</>}
        </button>
      </div>

      {/* Hover center Add to Cart */}
      <div
        className="center-button"
        onClick={(e) => {
          e.stopPropagation();
          addToCart(item);
        }}
      >
        <FaShoppingCart />

      </div>
    </div>


  );
};

export default ProductCard;
