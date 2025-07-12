import React, { useEffect, useState } from "react";
import ProductReview from "./ProductReview";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import Products from "./Products";
import { useLocation } from "react-router-dom";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const location = useLocation();
  const { productId } = location.state || {};
  const [product, setProduct] = useState(null);
  const { get,post } = useApi();
  const userId = Number(localStorage.getItem("userId")); 

  const [selectedImage, setSelectedImage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProductById();
  }, []);

  const fetchProductById = async () => {
    try {
      const response = await get(`${endpoints.getProductById}/${productId}`);
      const fetchedProduct = response.data;
      setProduct(fetchedProduct);

      // Set defaults from first variant
      if (fetchedProduct?.variants?.length > 0) {
        const firstVariant = fetchedProduct.variants[0];
        setSelectedImage(firstVariant.images?.[0] || fetchedProduct.images?.[0]);
        setSelectedColor(firstVariant.color || "");
        setSelectedSize(firstVariant.size || "");
      } else {
        setSelectedImage(fetchedProduct.images?.[0]);
      }
    } catch (error) {
      console.log("Error Fetching Products", error.message);
    }
  };

  // Get unique colors and sizes from variants
  const uniqueColors = [
    ...new Set(product?.variants?.map((variant) => variant.color)),
  ];
  const uniqueSizes = [
    ...new Set(product?.variants?.map((variant) => variant.size)),
  ];

  const addToCart=async(product)=>{
    console.log(product.id)
    const payload={
      userId:userId,
      productId:product.id,
      quantity:quantity
    }

    try {
      const res=await post(endpoints.addToCart,payload)
      toast.success(res.message  || "Product Added Successfully Go to Cart")
      
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <section>
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Column - Images */}
        <div className="flex gap-6">
          {/* Vertical Thumbnails */}
          <div className="flex flex-col gap-4">
            {product?.images?.map((img, index) => (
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
          <h2 className="text-3xl font-bold mb-2 integral">{product?.title}</h2>

          <div className="flex items-center space-x-2 mb-2">
            <div className="text-yellow-500 text-xl">
              ★★★★★ <span className="text-gray-800 satosi_light">4.5/5</span>
            </div>
          </div>

          <div className="mb-2">
            <span className="text-2xl font-semibold text-black mr-2 satosi_bold">
              ₹{product?.variants?.[0]?.price}
            </span>
            <span className="text-gray-400 line-through satosi_light">
              ₹{Math.round(
                product?.variants?.[0]?.price /
                  (1 - product?.variants?.[0]?.discountPercent / 100)
              )}
            </span>
            <span className="text-red-500 font-medium ml-2 satosi_light">
              -{product?.variants?.[0]?.discountPercent}%
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-4 satosi_light">
            {product?.description}
          </p>

          {/* Color Picker */}
          <div className="mb-4">
            <h4 className="font-medium mb-2 satosi_light">Select Colors</h4>
            <div className="flex gap-3">
              {uniqueColors.map((color) => (
                <button
                  key={color}
                  className={`w-10 h-10 border-2 ${
                    selectedColor === color ? "border-black" : "border-gray-300"
                  }`}
                  style={{
                    backgroundColor: color.toLowerCase(),
                    borderRadius: "100px",
                  }}
                  onClick={() => setSelectedColor(color)}
                ></button>
              ))}
            </div>
          </div>

          {/* Size Picker */}
          <div className="mb-4">
            <h4 className="font-medium mb-2 satosi_light">Choose Size</h4>
            <div className="flex gap-3 flex-wrap">
              {uniqueSizes.map((size) => (
                <button
                  style={{ borderRadius: "100px" }}
                  key={size}
                  className={`px-4 py-2 text-sm border ${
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

            <button
              className="bg-black w-90 satosi_light text-white px-6 py-3 hover:opacity-90"
              style={{ borderRadius: "100px" }}
              onClick={()=>{
                 addToCart(product)
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <ProductReview />
      <Products />
      <Footer />
    </section>
  );
};

export default ProductDetails;
