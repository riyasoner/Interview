import React, { useEffect, useState, useRef, useCallback } from "react";
import "../../../App.css";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useNavigate } from "react-router-dom";
import { FaFlagCheckered, FaHeart, FaRegHeart, FaTimesCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import { FaBolt, FaShoppingCart } from "react-icons/fa";
import EmptyProducts from "../pages/EmptyProducts";


const LIMIT = 10;

const NewArrival = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { get, post } = useApi();
  const navigate = useNavigate();
  const observer = useRef();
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


  // Fetch paginated products
  const fetchProducts = async (pageNum) => {
    try {
      const res = await get(`${endpoints.getNewArrivalProducts}?page=${pageNum}&limit=${LIMIT}`);

      if (res.products?.length) {
        setProducts((prev) => [...prev, ...res.products]);
        setHasMore(res.products.length === LIMIT);
      } else {
        setHasMore(false);
      }
      const wishlistRes = await get(`${endpoints.getWishlistByUser}/${userId}`);
      setWishlistIds(wishlistRes.data?.map((item) => item.productId) || []);
    } catch (err) {
      console.error("Error fetching products:", err.message);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const lastProductRef = useCallback(
    (node) => {
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [hasMore]
  );

  const addToWishList = async (product, e) => {
    e.stopPropagation();
    const payload = {
      userId: localStorage.getItem("userId"),
      productId: product.id,
    };
    try {
      const response = await post(endpoints.addToWishlist, payload);
      toast.success(response.message);
    } catch (error) {
      console.log(error.message);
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
    p.discountPercent ? (p.price / (1 - p.discountPercent / 100)).toFixed(0) : null;

  const repeatRating = (rating = 4) => "⭐".repeat(Math.floor(rating));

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


  const ProductCard = ({ product, isLast }) => {
    return (


      // <div ref={isLast ? lastProductRef : null}
      //   className="border rounded-2xl p-4 shadow-sm hover:shadow-lg hover:scale-[1.015] transition-all duration-300 cursor-pointer relative group bg-white"
      // onClick={() =>
      //   navigate("/product_page", { state: { productId: product.id } })
      // }
      // >
      //   {/* Wishlist Heart Button */}
      //   <button
      //     style={{ borderRadius: "50%" }}
      //     onClick={(e) => toggleWishlist(product, e)}
      //     className={`absolute right-2 top-2 z-10 p-2 rounded-full transition duration-300 ${wishlistIds.includes(product.id)
      //       ? "bg-red-500 text-white"
      //       : "bg-white text-purple"
      //       }`}
      //   >
      //     {wishlistIds.includes(product.id) ? (
      //       <FaHeart className="text-xl" />
      //     ) : (
      //       <FaRegHeart className="text-xl group-hover:scale-110 transition-transform duration-300" />
      //     )}
      //   </button>



      //   {/* Product Image */}
      //   <div className="overflow-hidden rounded-xl mb-4">
      //     <img
      //       src={getFirstImage(product)}
      //       alt={product.title}
      //       className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-300"
      //     />
      //   </div>

      //   {/* Product Title */}
      //   <h3
      //     className="font-medium text-gray-800 mb-1"
      //     style={{ fontSize: 20 }}
      //   >
      //     {product.title}
      //   </h3>

      //   {/* Rating */}
      //   {/* <div className="flex items-center text-yellow-500 text-sm mb-1">
      //         {repeatRating(product.rating)}
      //         <span className="ml-1 text-gray-500">({product.rating ?? 4})</span>
      //       </div> */}

      //   {/* Price */}
      //   <div className="text-lg font-semibold text-gray-900">
      //     ₹{product.price}
      //     {getOldPrice(product) && (
      //       <span className="ml-2 text-sm line-through text-red-500">
      //         ₹{getOldPrice(product)}
      //       </span>
      //     )}
      //   </div>

      //   {/* Buttons */}
      //  <button
      //       style={{borderRadius:"10px"}}
      //         className={`w-full flex items-center justify-center gap-2 mt-1 font-semibold py-2 rounded-2xl transition-all duration-300 shadow-md ${product?.stock === 0 || product?.variants?.some(variant => variant.stock === 0)
      //             ? "bg-gray-400 cursor-not-allowed text-white"
      //             : "text-white button hover:bg-purple-700 hover:shadow-lg"
      //           }`}
      //         disabled={product?.stock === 0 || product?.variants?.some(variant => variant.stock === 0)}
      //         onClick={() => {
      //           if (
      //             product?.stock === 0 ||
      //             product?.variants?.some(variant => variant.stock === 0)
      //           )
      //             return;
      //           navigate(buyNow(product));
      //         }}
      //       >
      //         <FaBolt className="text-white" />
      //         Buy Now
      //       </button>

      //   <button
      //     className="w-full flex items-center justify-center gap-2 font-semibold py-2 mt-2 bg-black rounded-2xl text-white transition-all duration-300 shadow-md hover:shadow-lg hover:bg-gray-900"
      //     style={{ borderRadius: "10px" }}
      //     onClick={() => {

      //       addToCart(product)

      //     }}
      //   >
      //     <FaShoppingCart className="text-white" />
      //     Add To Cart
      //   </button>
      // </div>
      <div ref={isLast ? lastProductRef : null}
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
              if (!userId) {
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
            {(product?.stock === 0 ||
              product?.variants?.some((v) => v.stock === 0)) ? (<>
                <FaTimesCircle className="inline-block mr-1 " />
                Out Of Stock
              </>) : (<>
                <FaBolt className="inline-block mr-1" />
                Buy Now</>)}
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
  };

  return (
    <>

      <section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl font-bold mb-10 text-center"
          // style={{ fontFamily: "IntegralCF, sans-serif" }}
          >
            NEW ARRIVALS
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {products.length === 0 ? (
              <div className="col-span-full flex justify-center items-center py-10">
                <EmptyProducts />
              </div>

            ) : products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                isLast={index === products.length - 1}
              />
            ))}
          </div>

          {!hasMore && (

            <p className="text-center mt-6 text-gray-600 text-lg font-semibold flex items-center justify-center gap-2">
              <FaFlagCheckered className="text-green-500 text-xl" />
              You’ve reached the end!
            </p>
          )}
        </div>
      </section>

    </>
  );
};

export default NewArrival;
