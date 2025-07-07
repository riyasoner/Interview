import React from "react";
import "../../../App.css";
import { Card } from "react-bootstrap";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";


// Sample product data
const products = [
  {
    id: 1,
    title: "T-shirt with Tape Details",
    image: "/photo/Tshirt.png",
    rating: 4.6,
    price: 120,
  },
  {
    id: 2,
    title: "Skinny Fit Jeans",
    image: "/photo/jeans.png",
    rating: 3.5,
    price: 240,
    oldPrice: 260,
  },
  {
    id: 3,
    title: "Checkered Shirt",
    image: "/photo/shirt.png",
    rating: 4.5,
    price: 180,
  },
  {
    id: 4,
    title: "Sleeve Striped T-shirt",
    image: "/photo/tshirt-o.png",
    rating: 3.4,
    price: 130,
    oldPrice: 160,
  },
];

const NewArrival = () => {
  return (
    <>
    <Navbar/>
      <section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Heading */}
          <h2 className="text-4xl font-bold mb-10 text-center" style={{ fontFamily: "IntegralCF,sans-serif" }}>NEW ARRIVALS</h2>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="border   rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-52 object-cover mb-4 rounded-lg"
                />
                <h3 className="font-medium text-gray-800 mb-1" style={{ fontFamily: "satosi_bold", fontSize: "20px" }}>{product.title}</h3>

                {/* Rating */}
                <div className="flex items-center text-yellow-500 text-sm mb-1">
                  {"⭐".repeat(Math.floor(product.rating))}
                  <span className="ml-1 text-gray-500">({product.rating})</span>
                </div>

                {/* Price */}
                <div className="text-lg font-semibold text-gray-900">
                  ${product.price}
                  {product.oldPrice && (
                    <span className="ml-2 text-sm line-through text-red-500">
                      ${product.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            ))}

          </div>
          <div className="text-center mt-4">
            <a className="text-center " style={{ textDecoration: "none", color: "black" }}>View All</a>
          </div>

        </div>
      </section>
      <section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Heading */}
          <h2 className="text-4xl font-bold mb-10 text-center" style={{ fontFamily: "IntegralCF,sans-serif" }}>TOP SELLING</h2>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="border   rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-52 object-cover mb-4 rounded-lg"
                />
                <h3 className="font-medium text-gray-800 mb-1" style={{ fontFamily: "satosi_bold", fontSize: "20px" }}>{product.title}</h3>

                {/* Rating */}
                <div className="flex items-center text-yellow-500 text-sm mb-1">
                  {"⭐".repeat(Math.floor(product.rating))}
                  <span className="ml-1 text-gray-500">({product.rating})</span>
                </div>

                {/* Price */}
                <div className="text-lg font-semibold text-gray-900">
                  ${product.price}
                  {product.oldPrice && (
                    <span className="ml-2 text-sm line-through text-red-500">
                      ${product.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <a className="text-center " style={{ textDecoration: "none", color: "black" }}>View All</a>
          </div>
        </div>
      </section>

      <section className=" py-12 ">
       
        <div className="max-w-7xl mx-auto px-4 mt-4">
           <div className=" bg-gray-200 p-12  rounded-2xl">
          {/* Section Title */}
          <h2
            className="text-3xl md:text-4xl  font-bold text-center mb-10"
            style={{ fontFamily: 'IntegralCF, sans-serif' }}
          >
            BROWSE BY DRESS STYLE
          </h2>

          {/* Custom Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-auto main1 mt-16 h-[400px] rounded-2xl">
            {/* Casual */}
            <div className="bg-white rounded-[20px] overflow-hidden shadow-sm flex">
              {/* Text - Left side */}
              <div
                className="p-4 text-lg font-semibold flex-1"
                style={{ fontFamily: 'satosi_bold, sans-serif' }}
              >
                Casual
              </div>

              {/* Image - Right side */}
              {/* <div className="flex justify-end items-end h-64 w-[100px]">
                <img
                  src="/photo/dressStyle1.png"
                  alt="Casual"
                  className="h-full w-full object-cover"
                />
              </div> */}
            </div>



            {/* Formal (spans 2 columns) */}
            <div className="bg-white rounded-[20px] overflow-hidden shadow-sm md:col-span-2">
              <div
                className="p-4 text-lg font-semibold"
                style={{ fontFamily: 'satosi_bold, sans-serif' }}
              >
                Formal
              </div>
              {/* <img
                src="/photo/dressStyle2.png"
                alt="Formal"
                className="w-full h-64 object-cover"
              /> */}

            </div>

            {/* Party */}
            <div className="bg-white rounded-[20px] overflow-hidden shadow-sm md:col-span-2">
              <div
                className="p-4 text-lg font-semibold"
                style={{ fontFamily: 'satosi_bold, sans-serif' }}
              >
                Formal
              </div>
              {/* <img
                src="/photo/dressStyle3.png"
                alt="Formal"
                className="w-full h-64 object-cover"
              /> */}

            </div>

            {/* Gym */}
            <div className="bg-white rounded-[20px] overflow-hidden shadow-sm">
              <div
                className="p-4 text-lg font-semibold"
                style={{ fontFamily: 'satosi_bold, sans-serif' }}
              >
                GYM
              </div>
              {/* <img
                src="/photo/dressStyle4.png"
                alt="Casual"
                className="w-full h-64 object-cover"
              /> */}

            </div>
          </div>
        </div>
        </div>
      </section>
     
     
     <Footer/>

  

    </>
  );
};

export default NewArrival;
