import React from "react";
import { useNavigate } from "react-router-dom";

const Thank = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#8ec5fc] to-[#e0c3fc] px-4 py-10">
      <div className="bg-white shadow-2xl rounded-3xl max-w-2xl w-full flex flex-col items-center text-center p-10 animate-fade-in-up">

        {/* Illustration */}
        <img
          src="https://img.freepik.com/free-vector/thank-you-lettering_1262-6963.jpg"
          alt="Success Illustration"
          className="w-52 md:w-60 mb-6"
        />

        {/* Thank You Message */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">Thank You!</h1>
        <p className="text-gray-600 text-base md:text-lg mb-6">
          We appreciate your order. Your items will be on their way soon. 💖
        </p>

        {/* CTA Button */}
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default Thank;
