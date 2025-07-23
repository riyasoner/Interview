// import React from "react";
// import { useNavigate } from "react-router-dom";

// const HeroSection = () => {
//   const navigate=useNavigate();

//   return (
//   <section className=" w-full">
//   {/* Main container matches Navbar's max width and padding */}
//   <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
//     {/* Text Area */}
//     <div className="w-full lg:w-1/2 text-start">
//       <h1
//         className="font-extrabold text-purple leading-tight mb-6  md:text-[3rem] lg:text-[4rem]"
//         // style={{ fontFamily: "IntegralCF, sans-serif",fontSize:"4rem" }}
//       >
//         FIND CLOTHES <br />
//         THAT MATCHES <br />
//         YOUR STYLE
//       </h1>

//       <p
//         className="text-gray-700 text-base md:text-lg mb-6"
//         style={{ fontFamily: "Satosi_light, sans-serif" }}
//       >
//         Browse through our diverse range of meticulously crafted garments, designed
//         to bring out your individuality and cater to your sense of style.
//       </p>

//       <div className="flex justify-center lg:justify-start">
//         <button
//           className=" px-6 py-3 rounded-full  transition button"
//           style={{ height: "4rem", width: "15rem", borderRadius: "5rem" }}
//          onClick={()=>{
//           navigate("/product_list")
//          }}  >
//           Shop Now
//         </button>
//       </div>

//       {/* Stats */}
//       <div className="flex flex-wrap gap-10 md:gap-20 mt-10 justify-center lg:justify-start">
//         <div className="text-center">
//           <p
//             className="text-3xl md:text-4xl"
//             style={{ fontFamily: "satosi_bold, sans-serif" }}
//           >
//             200+
//           </p>
//           <p
//             className="text-sm text-gray-500"
//             style={{ fontFamily: "satosi_light, sans-serif" }}
//           >
//             International Brands
//           </p>
//         </div>
//         <div className="text-center">
//           <p
//             className="text-3xl md:text-4xl"
//             style={{ fontFamily: "satosi_bold, sans-serif" }}
//           >
//             2,000+
//           </p>
//           <p
//             className="text-sm text-gray-500"
//             style={{ fontFamily: "satosi_light, sans-serif" }}
//           >
//             High-Quality Products
//           </p>
//         </div>
//         <div className="text-center">
//           <p
//             className="text-3xl md:text-4xl"
//             style={{ fontFamily: "satosi_bold, sans-serif" }}
//           >
//             30,000+
//           </p>
//           <p
//             className="text-sm text-gray-500"
//             style={{ fontFamily: "satosi_light, sans-serif" }}
//           >
//             Happy Customers
//           </p>
//         </div>
//       </div>
//     </div>

//     {/* Image Area */}
//     <div className="w-full lg:w-1/2">
//       <img
//         src="/hero.jpg" // image from public folder
//         alt="Fashion Models"
//         className="w-full max-h-[600px] object-contain"
//       />
//     </div>
//   </div>

//   {/* Brand Strip */}
//   <div className="bg-purple py-4 w-full">
//     <div className="max-w-7xl mx-auto px-4">
//       <div className="flex flex-wrap justify-evenly items-center text-white text-sm md:text-base font-semibold gap-y-4">
//         <span className="text-2xl">VERSACE</span>
//         <span className="text-2xl">ZARA</span>
//         <span className="text-2xl">GUCCI</span>
//         <span className="text-2xl">PRADA</span>
//         <span className="text-2xl">Calvin Klein</span>
//       </div>
//     </div>
//   </div>
// </section>

//   );
// };

// export default HeroSection;
import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const slides = [
  {
    id: 1,
    image: "https://images.meesho.com/images/marketing/1746425994914.webp",
    title: "Discover the Latest Collection",
    subtitle: "Trendy. Stylish. Affordable.",
  },
  {
    id: 2,
    image: "https://images.meesho.com/images/marketing/1746425994914.webp",
    title: "Big Sale 50% Off",
    subtitle: "Don't miss out. Limited time only!",
  },
  {
    id: 3,
    image: "https://images.meesho.com/images/marketing/1746425994914.webp",
    title: "New Arrivals Just Landed",
    subtitle: "Be the first to grab them!",
  },
];

function Hero() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperReady, setSwiperReady] = useState(false);

  useEffect(() => {
    setSwiperReady(true);
  }, []);

  return (
    <div className="w-full h-[90vh] relative group overflow-hidden">
      {swiperReady && (
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onSwiper={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="h-full w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div
                className="w-full h-full bg-cover bg-center flex items-center justify-end px-6 md:px-16"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="text-center text-white max-w-md md:max-w-xl">
                  <h2 className="text-2xl md:text-5xl font-bold drop-shadow-md mb-2 md:mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-sm md:text-xl drop-shadow-md">
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* Arrows */}
      <div
        ref={prevRef}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 z-20 text-white text-3xl cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <FaArrowLeft />
      </div>
      <div
        ref={nextRef}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 z-20 text-white text-3xl cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <FaArrowRight />
      </div>
    </div>
  );
}

export default Hero;
