import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md w-full transform transition duration-300 hover:scale-105">
        <div className="flex justify-center mb-6 button text-6xl animate-bounce">
          <FaShoppingCart />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Oops! Empty Cart</h2>
        <p className="text-gray-600 mb-6 text-sm">
          You haven’t added anything to your cart yet. Start shopping now!
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-2 px-8 rounded-full shadow-lg transition duration-300"
        >
          🛍 Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default EmptyCart;
