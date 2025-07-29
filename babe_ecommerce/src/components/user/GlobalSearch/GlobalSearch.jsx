import React, { useEffect, useState, useRef, useCallback } from "react";
import "../../../App.css";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useNavigate, useLocation } from "react-router-dom";
import { FaHeart, FaRegHeart, FaBolt, FaShoppingCart } from "react-icons/fa";
import { toast } from "react-toastify";
import EmptyProducts from "../pages/EmptyProducts";

const LIMIT = 10;

const GlobalSearch = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [quantity] = useState(1);

  const { get, post } = useApi();
  const navigate = useNavigate();
  const observer = useRef();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const keyword = params.get("keyword") || "";
  const userId = localStorage.getItem("userId");

  const fetchProducts = async (pageNum) => {
    try {
      const res = await get(
        `${endpoints.globalSearch}?keyword=${encodeURIComponent(keyword)}&page=${pageNum}&limit=${LIMIT}`
      );

      if (res.data?.length) {
        if (pageNum === 1) {
          setProducts(res.data);
        } else {
          setProducts((prev) => [...prev, ...res.data]);
        }
        setHasMore(res.data.length === LIMIT);
      } else {
        if (pageNum === 1) setProducts([]);
        setHasMore(false);
      }

      const wishlistRes = await get(`${endpoints.getWishlistByUser}/${userId}`);
      setWishlistIds(wishlistRes.data?.map((item) => item.productId) || []);
    } catch (err) {
      console.error("Error fetching products:", err.message);
    }
  };

  useEffect(() => {
    if (keyword.trim()) {
      setPage(1);
      fetchProducts(1);
    }
  }, [keyword]);

  useEffect(() => {
    if (page > 1) fetchProducts(page);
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

  const toggleWishlist = async (product, e) => {
    e.stopPropagation();
    const payload = { userId, productId: product.id };

    try {
      if (wishlistIds.includes(product.id)) {
        const response = await post(endpoints.removeFromWishlist, payload);
        toast.success(response.message || "Removed from wishlist");
        setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      } else {
        const response = await post(endpoints.addToWishlist, payload);
        toast.success(response.message || "Added to wishlist");
        setWishlistIds((prev) => [...prev, product.id]);
      }
    } catch (error) {
      console.log("Wishlist toggle error:", error.message);
    }
  };

  const addToCart = async (product) => {
    const payload = {
      userId: userId,
      productId: product.id,
      quantity: quantity,
      variantId: product?.variants?.[0]?.id,
    };

    try {
      const res = await post(endpoints.addToCart, payload);
      toast.success(res.message || "Product Added Successfully Go to Cart");
      setTimeout(() => navigate("/cart"), 1500);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getFirstImage = (product) => {
    const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;
    if (product.images?.[0]) return `${baseUrl}/${product.images[0]}`;
    if (product.variants?.[0]?.images?.[0])
      return `${baseUrl}/${product.variants[0].images[0]}`;
    return "/photo/dressStyle1.png";
  };

  const getOldPrice = (p) =>
    p.discountPercent ? (p.price / (1 - p.discountPercent / 100)).toFixed(0) : null;

  const ProductCard = ({ product, isLast }) => (
    <div
      ref={isLast ? lastProductRef : null}
      className="border rounded-2xl p-4 shadow-sm hover:shadow-lg hover:scale-[1.015] transition-all duration-300 cursor-pointer relative group bg-white"
    >
      <button
        style={{ borderRadius: "50%" }}
        onClick={(e) => toggleWishlist(product, e)}
        className={`absolute right-2 top-2 z-10 p-2 rounded-full transition duration-300 ${
          wishlistIds.includes(product.id)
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

      <div className="overflow-hidden rounded-xl mb-4">
        <img
          src={getFirstImage(product)}
          alt={product.title}
          className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <h3 className="font-medium text-gray-800 mb-1" style={{ fontSize: 20 }}>
        {product.title}
      </h3>

      <div className="text-lg font-semibold text-gray-900">
        ₹{product.price}
        {getOldPrice(product) && (
          <span className="ml-2 text-sm line-through text-red-500">
            ₹{getOldPrice(product)}
          </span>
        )}
      </div>

      <button
        className="w-full flex items-center justify-center gap-2 mt-1 text-white font-semibold py-2 rounded-2xl button hover:bg-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
        onClick={() =>
          navigate("/product_page", { state: { productId: product.id } })
        }
      >
        <FaBolt className="text-white" />
        Buy Now
      </button>

      <button
        className="w-full flex items-center justify-center gap-2 font-semibold py-2 mt-2 bg-black rounded-2xl text-white transition-all duration-300 shadow-md hover:shadow-lg hover:bg-gray-900"
        onClick={() => addToCart(product)}
        style={{borderRadius:"10px"}}
      >
        <FaShoppingCart className="text-white" />
        Add To Cart
      </button>
    </div>
  );

  return (
    <section id="globalsearch" className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-10 text-center">
          {/* Search Results for "{keyword}" */}
          Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
          {products.length === 0 ? (
            <div className="col-span-4 flex items-center justify-center">
              <EmptyProducts />
            </div>
          ) : (
            products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                isLast={index === products.length - 1}
              />
            ))
          )}
        </div>

        {!hasMore && products.length > 0 && (
          <p className="text-center mt-6 text-gray-500">
            🎉 You’ve reached the end!
          </p>
        )}
      </div>
    </section>
  );
};

export default GlobalSearch;
