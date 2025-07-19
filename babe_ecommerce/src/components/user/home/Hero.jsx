import React from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate=useNavigate();

  return (
  <section className=" w-full">
  {/* Main container matches Navbar's max width and padding */}
  <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
    {/* Text Area */}
    <div className="w-full lg:w-1/2 text-start">
      <h1
        className="font-extrabold text-purple leading-tight mb-6 text-[4rem] md:text-[3rem] lg:text-[4rem]"
        style={{ fontFamily: "IntegralCF, sans-serif",fontSize:"4rem" }}
      >
        FIND CLOTHES <br />
        THAT MATCHES <br />
        YOUR STYLE
      </h1>

      <p
        className="text-gray-700 text-base md:text-lg mb-6"
        style={{ fontFamily: "Satosi_light, sans-serif" }}
      >
        Browse through our diverse range of meticulously crafted garments, designed
        to bring out your individuality and cater to your sense of style.
      </p>

      <div className="flex justify-center lg:justify-start">
        <button
          className=" px-6 py-3 rounded-full  transition button"
          style={{ height: "4rem", width: "15rem", borderRadius: "5rem" }}
         onClick={()=>{
          navigate("/product_list")
         }}  >
          Shop Now
        </button>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-10 md:gap-20 mt-10 justify-center lg:justify-start">
        <div className="text-center">
          <p
            className="text-3xl md:text-4xl"
            style={{ fontFamily: "satosi_bold, sans-serif" }}
          >
            200+
          </p>
          <p
            className="text-sm text-gray-500"
            style={{ fontFamily: "satosi_light, sans-serif" }}
          >
            International Brands
          </p>
        </div>
        <div className="text-center">
          <p
            className="text-3xl md:text-4xl"
            style={{ fontFamily: "satosi_bold, sans-serif" }}
          >
            2,000+
          </p>
          <p
            className="text-sm text-gray-500"
            style={{ fontFamily: "satosi_light, sans-serif" }}
          >
            High-Quality Products
          </p>
        </div>
        <div className="text-center">
          <p
            className="text-3xl md:text-4xl"
            style={{ fontFamily: "satosi_bold, sans-serif" }}
          >
            30,000+
          </p>
          <p
            className="text-sm text-gray-500"
            style={{ fontFamily: "satosi_light, sans-serif" }}
          >
            Happy Customers
          </p>
        </div>
      </div>
    </div>

    {/* Image Area */}
    <div className="w-full lg:w-1/2">
      <img
        src="/hero.jpg" // image from public folder
        alt="Fashion Models"
        className="w-full max-h-[600px] object-contain"
      />
    </div>
  </div>

  {/* Brand Strip */}
  <div className="bg-purple py-4 w-full">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-wrap justify-evenly items-center text-white text-sm md:text-base font-semibold gap-y-4">
        <span className="text-2xl">VERSACE</span>
        <span className="text-2xl">ZARA</span>
        <span className="text-2xl">GUCCI</span>
        <span className="text-2xl">PRADA</span>
        <span className="text-2xl">Calvin Klein</span>
      </div>
    </div>
  </div>
</section>

  );
};

export default HeroSection;
