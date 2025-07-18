import React, { useEffect, useState } from "react";
import { IoChevronDownSharp, IoChevronForward } from "react-icons/io5";
import { FiSliders } from "react-icons/fi";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";

const FiltersSidebar = ({ selectedFilters, setSelectedFilters, onApplyFilters }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [categories, setCategories] = useState([]);
  const { get } = useApi();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await get(endpoints.getAllCategories);
      const transformedData = (response.data || []).map((cat) => ({
        id: cat.id,
        name: cat.name,
        subItems: cat.subcategories.map((sub) => ({ id: sub.id, name: sub.name })),
      }));
      setCategories(transformedData);
    } catch (error) {
      console.log("Error fetching categories", error);
    }
  };

  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const toggleSize = (size) => {
    setSelectedFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const toggleStyle = (style) => {
    setSelectedFilters((prev) => ({
      ...prev,
      styles: prev.styles.includes(style)
        ? prev.styles.filter((s) => s !== style)
        : [...prev.styles, style],
    }));
  };

  const toggleColor = (color) => {
    setSelectedFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const toggleCategory = (categoryId) => {
    setSelectedFilters((prev) => ({
      ...prev,
      categoryId: prev.categoryId === categoryId ? "" : categoryId, 
      page: 1,
    }));
  };


  const handlePriceChange = (e) => {
    const newMax = parseInt(e.target.value);
    setSelectedFilters((prev) => ({
      ...prev,
      maxPrice: newMax,
    }));
  };

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div className="space-y-1 text-gray-700 text-sm">
        {categories.map((cat, index) => (
          <div key={cat.id}>
            <div
              onClick={() => toggleDropdown(index)}
              className="cursor-pointer hover:text-black flex justify-between items-center"
            >
              {cat.name}
              <span>{openIndex === index ? <IoChevronDownSharp /> : <IoChevronForward />}</span>
            </div>

            {openIndex === index && (
              <div className="ml-4 mt-1 space-y-1 text-gray-600">
                {cat.subItems.map((sub) => (
                  <div
                    key={sub.id}
                    onClick={() => toggleCategory(sub.id)}
                    className={`cursor-pointer hover:text-black ${selectedFilters.categoryId === sub.id ? "text-black font-semibold" : ""
                      }`}
                  >
                    {sub.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Price */}
      <div>
        <h3 className="text-sm font-medium text-gray-800 mb-1">Price</h3>
        <div className="flex justify-between text-xs text-gray-500">
          <span>${selectedFilters.minPrice || 0}</span>
          <span>${selectedFilters.maxPrice || 200}</span>
        </div>
        <input
          type="range"
          min="50"
          max="2000"
          value={selectedFilters.maxPrice || 200}
          onChange={handlePriceChange}
          className="w-full accent-black"
        />
      </div>

      {/* Colors */}
      {/* Colors */}
      <div>
        <h3 className="text-sm font-medium text-gray-800 mb-2">Colors</h3>
        <div className="flex flex-wrap gap-2">
          {[
            "green", "red", "yellow", "orange", "blue", "purple", "black", "white", "cyan"
          ].map((color, i) => (
            <div
              key={i}
              onClick={() => toggleColor(color)}
              className={`w-6 h-6 rounded-full border-2 cursor-pointer ${selectedFilters.colors.includes(color) ? "border-black scale-110" : "border-gray-300"
                }`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>


      {/* Sizes */}
      <div>
        <h3 className="text-sm font-medium text-gray-800 mb-2">Size</h3>
        <div className="flex flex-wrap gap-2">
          {["L", "M", "XL", "XXL"].map((size, i) => (
            <button
              key={i}
              onClick={() => toggleSize(size)}
              className={`text-sm px-3 py-1 rounded-full border ${selectedFilters.sizes.includes(size)
                ? "bg-black text-white border-black"
                : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>


      {/* Styles */}
      <div>
        <h3 className="text-sm font-medium text-gray-800 mb-2">Dress Style</h3>
        <div className="space-y-1 text-sm text-gray-700">
          {["Casual", "Formal", "Party", "Gym"].map((style, i) => (
            <div
              key={i}
              onClick={() => toggleStyle(style)}
              className={`cursor-pointer hover:text-black ${selectedFilters.styles.includes(style) ? "font-semibold text-black" : ""
                }`}
            >
              {style}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden p-4">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="text-black p-2 rounded-full text-2xl hover:bg-gray-100"
          aria-label="Show Filters"
        >
          <FiSliders />
        </button>
      </div>

      {/* Mobile Filter Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex justify-center items-center">
          <div className="bg-white p-6 w-11/12 max-w-md rounded-xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="text-gray-500 hover:text-black text-xl"
              >
                ×
              </button>
            </div>
            <FiltersContent />
            <button
              onClick={() => {
                onApplyFilters();
                setShowMobileFilters(false);
              }}
              className="mt-4 w-full py-2 button text-white rounded-lg hover:bg-gray-900"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-full lg:w-1/4 p-5 border rounded-xl bg-white">
        <div className="flex justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
          <FiSliders className="text-2xl mt-2" />
        </div>
        <div className="mt-4">
          <FiltersContent />
          <button
            onClick={onApplyFilters}
            className="mt-6 w-full py-2 mt-4 button text-white rounded-lg hover:bg-gray-900"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default FiltersSidebar;
