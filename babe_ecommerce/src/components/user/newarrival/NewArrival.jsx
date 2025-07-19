import React, { useEffect, useState, useRef, useCallback } from "react";
import "../../../App.css";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";

const LIMIT = 10;

const NewArrival = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { get, post } = useApi();
  const navigate = useNavigate();
  const observer = useRef();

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

  const ProductCard = ({ product, isLast }) => {
    return (
      <div
        ref={isLast ? lastProductRef : null}
        className="border rounded-xl p-4 shadow-sm hover:shadow-md transition cursor-pointer relative"
        onClick={() =>
          navigate("/product_page", { state: { productId: product.id } })
        }
      >
        <button
          onClick={(e) => addToWishList(product, e)}
          className="absolute right-2 top-2 z-10"
        >
          <FaHeart className="text-red-700 text-xl" />
        </button>

        <img
          src={getFirstImage(product)}
          alt={product.title}
          className="w-full h-52 object-cover mb-4 rounded-lg"
        />

        <h3 className="font-medium text-gray-800 mb-1" style={{ fontFamily: "satosi_bold", fontSize: 20 }}>
          {product.title}
        </h3>

        <div className="flex items-center text-yellow-500 text-sm mb-1">
          {repeatRating(product.rating)}
          <span className="ml-1 text-gray-500">({product.rating ?? 4})</span>
        </div>

        <div className="text-lg font-semibold text-gray-900">
          ₹{product.price}
          {getOldPrice(product) && (
            <span className="ml-2 text-sm line-through text-red-500">
              ₹{getOldPrice(product)}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <Navbar />
      <section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl font-bold mb-10 text-center"
            style={{ fontFamily: "IntegralCF, sans-serif" }}
          >
            NEW ARRIVALS
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                isLast={index === products.length - 1}
              />
            ))}
          </div>

          {!hasMore && (
            <p className="text-center mt-6 text-gray-500">🎉 You’ve reached the end!</p>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default NewArrival;
