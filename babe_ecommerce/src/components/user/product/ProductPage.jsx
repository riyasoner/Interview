import React, { useState } from "react";
import ProductReview from "./ProductReview";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import Products from "./Products";

const ProductDetails = () => {
  const images = [
    "https://picsum.photos/600/600?1",
    "https://picsum.photos/600/600?2",
    "https://picsum.photos/600/600?3",
  ];

  const colors = ["#000000", "#ff0000", "#00ff00"];
  const sizes = ["Small", "Sedium", "Large", "X-Large"];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <section>
        <Navbar/>
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Left Column - Images */}
      <div className="flex gap-6">
        {/* Vertical Thumbnails */}
        <div className="flex flex-col gap-4">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`thumb-${index}`}
              onClick={() => setSelectedImage(img)}
              className={`w-20 h-20 rounded-md border object-cover cursor-pointer ${
                selectedImage === img ? "border-black" : "border-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Main Image */}
        <div>
          <img
            src={selectedImage}
            alt="Selected"
            className="w-full h-[450px] object-cover rounded-xl border"
          />
        </div>
      </div>

      {/* Right Column - Product Info */}
      <div>
        <h2 className="text-3xl font-bold mb-2 integral">ONE LIFE GRAPHIC T-SHIRT</h2>
        <div className="flex items-center space-x-2 mb-2">
          <div className="text-yellow-500 text-xl">★★★★★ <span className="text-gray-800 satosi_light">4.5/5</span></div>
          {/* <p className="text-gray-600">4.5/5</p> */}
        </div>

        <div className="mb-2">
          <span className="text-2xl font-semibold text-black mr-2 satosi_bold">$260</span>
          <span className="text-gray-400 line-through satosi_light">$300</span>
          <span className="text-red-500 font-medium ml-2 satosi_light">-40%</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 satosi_light">
          This graphic t-shirt is perfect for any occasion. Created from soft, breathable fabric — superior comfort and style.
        </p>

        {/* Color Picker */}
        <div className="mb-4">
          <h4 className="font-medium mb-2 satosi_light">Select Colors</h4>
          <div className="flex gap-3">
            {colors.map((color) => (
              <button
                key={color}
                className={`w-10 h-10  border-2 ${
                  selectedColor === color ? "border-black" : "border-gray-300"
                }`}
                style={{ backgroundColor: color,borderRadius:"100px" }}
                onClick={() => setSelectedColor(color)}
              ></button>
            ))}
          </div>
        </div>

        {/* Size Picker */}
        <div className="mb-4">
          <h4 className="font-medium mb-2 satosi_light">Choose Size</h4>
          <div className="flex gap-3 flex-wrap">
            {sizes.map((size) => (
              <button
              style={{borderRadius:"100px"}}
                key={size}
                className={`px-4 py-2  text-sm border ${
                  selectedSize === size
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-600 border-gray-300"
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity and Add to Cart */}
        <div className="flex items-center gap-4 mt-6">
         <div className="flex items-center border rounded-full overflow-hidden w-60 h-[60px]">
  <button
    className="px-9 py-1 text-lg"
    onClick={() => setQuantity(Math.max(1, quantity - 1))}
  >
    -
  </button>
  <span className="px-7">{quantity}</span>
  <button
    className="px-4 py-1 text-lg"
    onClick={() => setQuantity(quantity + 1)}
  >
    +
  </button>
</div>

          <button className="bg-black w-90 satosi_light text-white px-6 py-3 hover:opacity-90" style={{borderRadius:"100px"}}>
            Add to Cart
          </button>
        </div>
      </div>
      
    </div>
    <ProductReview/>
    <Products/>
    

    <Footer/>
    </section>

  );
};

export default ProductDetails;
