import React, { useEffect, useState } from "react";
import "../../../App.css";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";

const NewArrivals = () => {
  const [newArrivalProducts, setNewArrivalProducts] = useState([]);
  const [topSellingProducts, setTopSellingProducts] = useState([]);
  const { get, post } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const newRes = await get(endpoints.getNewArrivalProducts);
        setNewArrivalProducts(newRes.products || []);
        const topRes = await get(endpoints.getOnSaleProducts);
        setTopSellingProducts(topRes.products || []);
      } catch (err) {
        console.error("Error fetching products:", err.message);
      }
    };
    fetchProducts();
  }, []);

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
    if (product.images?.length) return product.images[0];
    if (product.variants?.length && product.variants[0].images?.length)
      return product.variants[0].images[0];
    return "/placeholder.png";
  };

  const getOldPrice = (p) =>
    p.discountPercent
      ? (p.price / (1 - p.discountPercent / 100)).toFixed(0)
      : null;

  const repeatRating = (rating = 4) => "⭐".repeat(Math.floor(rating));

  const ProductCard = ({ product }) => (
    <div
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

      <h3
        className="font-medium text-gray-800 mb-1"
        style={{ fontFamily: "satosi_bold", fontSize: 20 }}
      >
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

  return (
    <>
      {/* 🆕 New Arrivals */}
      <section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl font-bold mb-10 text-center"
            style={{ fontFamily: "IntegralCF, sans-serif" }}
          >
            NEW ARRIVALS
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {newArrivalProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-4">
            <p
              style={{ textDecoration: "none", color: "black", cursor: "pointer" }}
              onClick={() => {
                navigate("/new_arrival");
              }}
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
            className="text-4xl font-bold mb-10 text-center"
            style={{ fontFamily: "IntegralCF, sans-serif" }}
          >
            TOP SELLING
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {topSellingProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-4">
            <p
              style={{ textDecoration: "none", color: "black", cursor: "pointer" }}
              onClick={() => {
                navigate("/on_sale");
              }}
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
              style={{ fontFamily: "IntegralCF, sans-serif" }}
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
