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
  const [quantity, setQuantity] = useState(1)
  const userId = localStorage.getItem("userId");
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

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.priceAtTheTime,
    0
  );
  const discount = cartItems.reduce((sum, item) => {
    const pct = item.cartProduct?.discountPercent || 0;
    return sum + item.quantity * item.priceAtTheTime * (pct / 100);
  }, 0);
  const total = subtotal - discount;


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
      priceAtTheTime:item.variants?.[0]?.price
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
      className="product-card"
      onClick={() =>
        navigate("/product_page", { state: { productId: product.id } })
      }
    >
      {/* Wishlist Heart Button */}
      <button
        onClick={(e) => toggleWishlist(product, e)}
        className={`wishlist-button ${wishlistIds.includes(product.id)
          ? "active-wishlist"
          : ""
          }`}
      >
        {wishlistIds.includes(product.id) ? (
          <FaHeart className="text-xl" />
        ) : (
          <FaRegHeart className="text-xl" />
        )}
      </button>

      {/* Card content */}
      <div className="card-content">
        <div className="product-image">
          <img src={getFirstImage(product)} alt={product.title} />
        </div>
        <h3>{product.title}</h3>
        <div className="price">
          ₹{product.price}
          {getOldPrice(product) && (
            <span className="old-price">₹{getOldPrice(product)}</span>
          )}
        </div>
        {(product?.stock === 0 ||
          product?.variants?.some((v) => v.stock === 0)) && (
            <span className="out-of-stock">Out Of Stock</span>
          )}
        {/* Buy Now button */}
        <button
          className={`buy-now-btn ${product?.stock === 0 ||
            product?.variants?.some((v) => v.stock === 0)
            ? "disabled"
            : ""
            }`}
          onClick={(e) => {
            e.stopPropagation();
            if(!userId){
              return navigate("/login")
            }
            if (
              product?.stock === 0 ||
              product?.variants?.some((v) => v.stock === 0)
            )
              return;
            navigate(buyNow(product));
          }}
        >
          <FaBolt /> Buy Now
        </button>
      </div>

      {/* Hover center Add to Cart */}
      <div
        className="center-button"
        onClick={(e) => {
          e.stopPropagation();
          addToCart(product);
        }}
      >
        <FaShoppingCart />

      </div>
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
