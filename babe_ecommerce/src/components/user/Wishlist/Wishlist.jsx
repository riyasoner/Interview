import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import { useNavigate } from "react-router-dom";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { toast } from "react-toastify";
import EmptyWishlist from "../pages/EmptyWishlist";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();
  const { get, post } = useApi();
  const userId = localStorage.getItem("userId");
   const [quantity, setQuantity] = useState(1)


  const getFirstImage = (product) =>
    product?.images?.length ? product.images[0] : "/placeholder.png";


  useEffect(() => {
    fetchWishlist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWishlist = async () => {
    try {
      const response = await get(`${endpoints.getWishlistByUser}/${userId}`);
      setWishlist(response.data || []);
    } catch (error) {
      console.error("Error fetching wishlist:", error.message);
    }
  };

  const handleRemove = async (productId) => {
    try {
      const payload = { userId, productId };
      const response = await post(endpoints.removeFromWishlist, payload);
      toast.success(response.data);
      fetchWishlist();
    } catch (error) {
      toast.error(error.message);
    }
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
    


  return (
    <>
     

      <div className="min-h-screen px-4 py-10 bg-gradient-to-b from-gray-100 to-white">
        <div className="max-w-7xl mx-auto">
          {wishlist.length > 0 && (
            <h2 className="text-4xl font-bold text-center mb-10 text-gray-800 ">
              My Wishlist
            </h2>
          )}

          {wishlist.length === 0 ? (
           
              <EmptyWishlist />
            
          ) : (
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4">
              {wishlist.map((item) => {
                const { product, productId, id: wishlistId } = item; // eslint-disable-line
                return (
                  <div
                    key={wishlistId}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
                  >
                   

                    {/* Product image */}
                    <img
                      src={getFirstImage(product)}
                      alt={product?.title}
                      className="w-full h-53 object-contain  group-hover:scale-105 transition-transform duration-300"
                      onClick={() =>
                        navigate("/product_page", {
                          state: { productId: product.id },
                        })
                      }
                    />

                    {/* Product content */}
                    <div className="p-5">
                      <h3 className=" font-bold text-gray-700 mb-2   " style={{fontSize:"20px",fontWeight:"700"}}>
                        {product?.title}
                      </h3>

                      <p className="text-gray-500 text-md mb-4 satosi_bold">
                        ₹{product?.price.toLocaleString()}
                      </p>

                      {/* Add to Cart */}
                      <button
                        className="w-full button text-white py-2 rounded-xl font-semibold hover:bg-gray-900 transition"
                        onClick={() =>
                          // navigate("/product_page", { state: { productId: product.id } })
                          addToCart(product)
                        }
                      >
                        Add to Cart
                      </button>

                      {/* Remove button (inside card) */}
                      <button
                        onClick={() => handleRemove(productId)}
                        className="w-full mt-2 py-2 border border-red-500 text-red-500 rounded-xl font-semibold hover:bg-red-50 transition"
                        style={{borderRadius:"10px"}}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

  
    </>
  );
}

export default Wishlist;
