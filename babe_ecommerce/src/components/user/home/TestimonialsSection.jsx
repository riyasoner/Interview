import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import NewsLetter from "../newsletter/NewsLetter";

const TestimonialsSection = () => {

  
  const testimonials = [
    {
      name: "Sarah M.",
      text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I’ve bought has exceeded my expectations.",
    },
    {
      name: "Alex K.",
      text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
    },
    {
      name: "James L.",
      text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
    },

    
  ];

  

  return (
    <section className="bg-white py-12 px-12">
      <div className="max-w-7xl px-4 mt-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-left mb-10" style={{ fontFamily: 'IntegralCF, sans-serif' }}>
          OUR HAPPY CUSTOMERS
        </h2>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10">
          {testimonials.map((item, index) => (
            <div key={index} className="border rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <div className="flex items-center mb-2">
                <span className="text-yellow-500 text-lg mr-1">★★★★★</span>
              </div>
              <h4 className="font-semibold flex items-center gap-1">
                {item.name}
                <FaCheckCircle className="text-green-500 text-sm" />
              </h4>
              <p className="text-gray-600 text-sm mt-2">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Newsletter CTA */}
      <NewsLetter/>
      </div>
    </section>

  );
};

export default TestimonialsSection;
