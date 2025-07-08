import React, { useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import Navbar from '../../../layout/Navbar';
import Footer from '../../../layout/Footer';
import { useNavigate } from 'react-router-dom';

const sampleWishlist = [
  {
    id: 1,
    name: 'Leather Handbag',
    price: 2499,
    image: 'https://picsum.photos/200/300',
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 3999,
    image: 'https://picsum.photos/200/300',
  },
  {
    id: 3,
    name: 'Stylish Sneakers',
    price: 2999,
    image: 'https://picsum.photos/200/300',
  },
];

function Wishlist() {
  const [wishlist, setWishlist] = useState(sampleWishlist);
  const navigate=useNavigate()

  const handleRemove = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen px-4 py-10 bg-gradient-to-b from-gray-100 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-10 text-gray-800 integral">My Wishlist</h2>

          {wishlist.length === 0 ? (
            <div className="text-center text-gray-500 text-lg">Your wishlist is empty 😢</div>
          ) : (
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
                >
                  {/* Top-right heart icon */}
                  {/* <button
                    onClick={() => handleRemove(item.id)}
                    className="absolute top-4 right-4 text-red-500 hover:scale-110 transition-transform z-10"
                    title="Remove from Wishlist"
                  >
                    <FaHeart size={22} />
                  </button> */}

                  {/* Product image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Product content */}
                  <div className="p-5">
                    <h3 className="text-xl font-semibold text-gray-700 mb-2 satosi_regular">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-md mb-4 satosi_bold">
                      ₹{item.price.toLocaleString()}
                    </p>

                    {/* Add to Cart Button */}
                    <button className="w-full bg-black text-white py-2 rounded-xl font-semibold hover:bg-gray-900 transition"
                    
                  
                  onClick={()=>{
                    navigate("/user/checkout")
                  }}>
                      Add to Cart
                    </button>

                    {/* Remove Button (inside card) */}
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="w-full mt-2 py-2 border border-red-500 text-red-500 rounded-xl font-semibold hover:bg-red-50 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Wishlist;
