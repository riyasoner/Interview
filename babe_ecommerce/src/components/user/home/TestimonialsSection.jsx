import React, { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import NewsLetter from "../newsletter/NewsLetter";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import "swiper/css/effect-coverflow";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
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
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-left mb-10">
          OUR HAPPY CUSTOMERS
        </h2>

        {/* Swiper Testimonials */}
        <Swiper
          modules={[Pagination, Autoplay, EffectCoverflow]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          slidesPerView="auto"
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          // spaceBetween={20}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
          }}
          className="w-full max-w-7xl gap-10 mx-auto py-10 "
        >
          {testimonials.map((item, index) => (
            <SwiperSlide
              key={index}
              className="max-w-xs  mx-4 transition-transform duration-500"
              style={{ width: "400px" }}
            >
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
