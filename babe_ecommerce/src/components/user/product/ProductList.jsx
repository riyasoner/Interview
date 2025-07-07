import React, { useState } from "react";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import FiltersSidebar from "./FiltersSidebar";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const [selectedFilters, setSelectedFilters] = useState({
    sizes: [],
    styles: [],
    colors: [],
  });

  const products = [
    {
      name: "Gradient Graphic T-shirt",
      price: 145,
      rating: 3.5,
      img: "/photo/shirt.png",
    },
    {
      name: "Polo with Tipping Details",
      price: 180,
      rating: 4.5,
      img: "/photo/jeans.png",
    },
    {
      name: "Black Striped T-shirt",
      price: 120,
      oldPrice: 150,
      discount: "30%",
      rating: 5,
      img: "/photo/tshirt-o.png",
    },
    {
      name: "Checkered Shirt",
      price: 180,
      rating: 4.5,
      img: "/photo/Tshirt.png",
    },
  ];

  return (
    <section>
      <Navbar />
      <div className="flex flex-col lg:flex-row p-4 gap-4">
        <FiltersSidebar
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
        />

        <div className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold satosi_bold">Casual</h2>
            <span className="text-sm text-gray-500 satosi_light">
              Showing 1–10 of 100 Products
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {products.map((item, i) => (
              <ProductCard key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default ProductList;
