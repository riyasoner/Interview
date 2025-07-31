import React, { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import NewsLetter from "../newsletter/NewsLetter";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const TestimonialsSection = () => {
  const { get } = useApi();
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await get(endpoints.getApprovedRatings);
      setTestimonials(response.data || []);
    } catch (error) {
      console.log("Error fetching Rating", error);
    }
  };

  return (
    <section className="bg-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-left mb-10">
          OUR HAPPY CUSTOMERS
        </h2>

        {/* Swiper Testimonials */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="h-full flex flex-col justify-between border rounded-xl p-6 shadow-sm hover:shadow-md transition bg-white min-h-[200px]">
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-500 text-lg mr-1">
                      {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
                    </span>
                  </div>
                  <h4 className="font-semibold flex items-center gap-1">
                    {item.user.fullName}
                    <FaCheckCircle className="text-green-500 text-sm" />
                  </h4>
                  <p className="text-gray-600 text-sm mt-2">{item.review}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Newsletter CTA */}
        <div className="mt-10">
          <NewsLetter />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
