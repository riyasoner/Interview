import React from "react";
import { FaCheckCircle } from "react-icons/fa";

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
        <div className="bg-black text-white rounded-xl mt-16 p-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <h3 className="text-xl px-2 md:text-2xl font-bold text-left md:text-left" style={{ fontFamily: 'IntegralCF, sans-serif' }}>
            STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="rounded-full px-5 py-3 w-full md:w-72 text-white placeholder-white border border-white"
            />
            <button className="bg-white text-black  px-6 py-3 font-semibold hover:bg-gray-200 transition w-full " style={{borderRadius:"50px"}}>
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>
    </section>

  );
};

export default TestimonialsSection;
