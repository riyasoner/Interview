import React from "react";
import { FaTrashAlt } from "react-icons/fa";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";

const cartItems = [
  {
    name: "Gradient Graphic T-shirt",
    price: 145,
    size: "Large",
    color: "White",
    img: "/photo/jeans.png",
  },
  {
    name: "Checkered Shirt",
    price: 180,
    size: "Medium",
    color: "Red",
    img: "/photo/Tshirt.png",
  },
  {
    name: "Skinny Fit Jeans",
    price: 240,
    size: "Large",
    color: "Blue",
    img: "/photo/shirt.png",
  },
];

const CartPage = () => {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const discount = subtotal * 0.2;
  const delivery = 15;
  const total = subtotal - discount + delivery;

  return (
  <section>
    <Navbar/>
  <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
  <h1 className="text-4xl font-extrabold mb-6 integral">Your Cart</h1>

  {/* Unified Grid Box */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 rounded-xl p-6 shadow-sm">
    
    {/* Left: Cart Items (2/3 width) */}
    <div className="lg:col-span-2 space-y-6">
      {cartItems.map((item, index) => (
        <div
          key={index}
          className="flex flex-col sm:flex-row justify-between items-center border rounded-lg p-4 shadow-sm gap-4"
        >
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <img
              src={item.img}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="text-sm satosi_light">
              <h2 className="font-semibold text-base mb- satosi_bold">{item.name}</h2>
              <p className="text-gray-500">Size: {item.size}</p>
              <p className="text-gray-500">Color: {item.color}</p>
              <p className="font-bold text-lg mt-1 satosi_bold">${item.price}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2 sm:mt-0">
            <button className="border border-gray-400 rounded-full w-8 h-8 text-lg font-medium hover:bg-gray-100">
              -
            </button>
            <span className="text-base font-medium">1</span>
            <button className="border border-gray-400 rounded-full w-8 h-8 text-lg font-medium hover:bg-gray-100">
              +
            </button>
            <button className="text-red-500 ml-2 text-xl hover:text-red-600">
              <FaTrashAlt />
            </button>
          </div>
        </div>
      ))}
    </div>

    {/* Right: Order Summary (1/3 width) */}
    <div className="w-full h-fit border rounded-xl p-6 satosi_light ">
      <h2 className="text-xl font-semibold mb-6 satosi_bold">Order Summary</h2>
      <div className="space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-700">Subtotal</span>
          <span className="font-semibold satosi_bold">${subtotal}</span>
        </div>
        <div className="flex justify-between text-red-500">
          <span>Discount (-20%)</span>
          <span className="satosi_bold">-${discount.toFixed(0)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-700">Delivery Fee</span>
          <span className="font-semibold satosi_bold">${delivery}</span>
        </div>
        <hr className="border-t my-2" />
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="satosi_bold">${total.toFixed(0)}</span>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 bg-gray-100 p-2 rounded-xl">
        <input
          type="text"
          placeholder="Add promo code"
          className="flex-1 bg-transparent outline-none px-2 text-sm"
        />
        <button className="bg-black text-white px-4 py-2 rounded-lg text-sm" style={{borderRadius:"100px"}}>
          Apply
        </button>
      </div>

      <button className="bg-black text-white w-full py-3 rounded-full mt-6 text-center font-medium hover:bg-gray-800 transition" style={{borderRadius:"100px"}}>
        Go to Checkout →
      </button>
    </div>
  </div>


   <div className=''>
          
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

</div>


<Footer/>
</section>

  );
};

export default CartPage;
