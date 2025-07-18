import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import useApi from '../../../hooks/useApi';
import endpoints from '../../../api/endpoints';
import { FaHeart } from 'react-icons/fa';


function Products() {


    const [products, setProducts] = useState([]);
  const { get, post } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await get(endpoints.getAllProducts);
        setProducts(res.data || []);
      } catch (err) {
        console.error("Error fetching products:", err.message);
      }
    };
    fetchProducts();
  }, []);

  const addToWishList = async (product, e) => {
    e.stopPropagation(); // prevent card click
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
   


<section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-4xl font-bold mb-10 text-center"
            style={{ fontFamily: "IntegralCF, sans-serif" }}
          >
            NEW ARRIVALS
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {/* <div className="text-center mt-4">
            <p style={{ textDecoration: "none", color: "black" }}
              onClick={() => {
                navigate("/new_arrival")
              }}>View All</p>
          </div> */}

            <div className=''>
          <div className="text-center mt-4">
            <a className="text-center " style={{ textDecoration: "none", color: "black" }}>View All</a>
          </div>
          <div className="bg-black text-white rounded-xl mt-16 p-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <h3 className="text-xl px-2 md:text-2xl font-bold text-left md:text-left" style={{ fontFamily: 'IntegralCF, sans-serif' }}>
            STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="rounded-full px-5 py-3 w-full md:w-72 text-white placeholder-white border border-white"
            />
            <button className="bg-white text-black  px-6 py-3 font-semibold hover:bg-gray-200 transition w-full " style={{borderRadius:"50px"}}>
              Subscribe to Newsletter
            </button>
          </div>
        </div>
        </div>
        </div>
      </section>
      </>
      


  )
}

export default Products


