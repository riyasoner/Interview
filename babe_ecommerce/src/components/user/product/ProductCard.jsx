
// ProductCard.jsx
import React from "react";
import { FaStar } from "react-icons/fa";

const ProductCard = ({ item }) => {
  return (
    <div className="rounded p-3 hover:shadow-lg transition duration-200 satosi_light">
      <img src={item.img} alt={item.name} className="w-full h-40 object-cover mb-2" />
      <h3 className="font-medium satosi_bold" style={{ fontSize: "18px" }}>{item.name}</h3>
      <div className="flex items-center text-yellow-400 text-sm mb-1">
        {Array.from({ length: 5 }, (_, i) => (
          <FaStar key={i} className={i < Math.floor(item.rating) ? "text-yellow-400" : "text-gray-300"} />
        ))}
        <span className="ml-1 text-gray-500">{item.rating}</span>
      </div>
      <div className="text-base font-semibold satosi_bold">
        ${item.price}
        {item.oldPrice && (
          <span className="line-through ml-2 text-sm text-gray-400 satosi_light">${item.oldPrice}</span>
        )}
        {item.discount && <span className="ml-2 text-sm text-red-500">-{item.discount}</span>}
      </div>
    </div>
  );
};

export default ProductCard;