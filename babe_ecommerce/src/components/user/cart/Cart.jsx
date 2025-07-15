import React, { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CartPage = () => {
  const { get, post, del, patch } = useApi();
  const userId = localStorage.getItem("userId");
  const [cartItems, setCartItems] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const navigate = useNavigate();
  const [finalTotal, setFinalTotal] = useState(0);
  const [baseTotal, setBaseTotal] = useState(0);

  

const [couponId, setCouponId] = useState(null);

  useEffect(() => {
    fetchCarts();
  }, []);

  const fetchCarts = async () => {
    try {
      const response = await get(`${endpoints.getCartByUser}/${userId}`);
      setCartItems(response.data || []);
    } catch (error) {
      console.log("Error in fetching Cart", error);
    }
  };
useEffect(() => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.priceAtTheTime,
    0
  );
  const discount = cartItems.reduce((sum, item) => {
    const pct = item.cartProduct?.discountPercent || 0;
    return sum + item.quantity * item.priceAtTheTime * (pct / 100);
  }, 0);
  const delivery = 30;
  const total = subtotal - discount + delivery;

  setBaseTotal(total);

  // Only update finalTotal if no coupon applied yet
  if (couponDiscount === 0) {
    setFinalTotal(total);
  }
}, [cartItems]);


  const handleDelete = async (cartId) => {
    try {
      await del(`${endpoints.removeCartItem}/${cartId}`);
      fetchCarts();
    } catch (error) {
      console.log("Delete Error", error);
    }
  };

  const updateCartQuantity = async (cartId, newQty) => {
    if (newQty < 1) return;
    try {
      await patch(`${endpoints.updateCartItem}`, {
        quantity: newQty,
        cartId: cartId,
      });
      setCartItems((prev) =>
        prev.map((c) => (c.id === cartId ? { ...c, quantity: newQty } : c))
      );
    } catch (err) {
      console.error("Qty‑update error", err);
    }
  };

  const inc = (cartId, qty) => updateCartQuantity(cartId, qty + 1);
  const dec = (cartId, qty) => updateCartQuantity(cartId, qty - 1);

 const handleCoupon = async () => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.priceAtTheTime,
    0
  );
  const discount = cartItems.reduce((sum, item) => {
    const pct = item.cartProduct?.discountPercent || 0;
    return sum + item.quantity * item.priceAtTheTime * (pct / 100);
  }, 0);
  const delivery = 30;
  const total = subtotal - discount + delivery;

  const payload = {
    userId,
    code: couponCode,
    totalAmount: total,
  };

  try {
    const response = await post(endpoints.applyCoupon, payload);
    toast.success(response.message || "Coupon applied successfully");

    // ✅ Update all related states
    setCouponDiscount(parseFloat(response.discount || 0));
    setFinalTotal(parseFloat(response.finalAmount || total));
    setCouponId(response.couponId || null);

    fetchCarts(); // optional but good to refresh
  } catch (error) {
    toast.error(error.response?.data?.message || "Invalid coupon");
    console.log("Error applying coupon", error);
  }
};


 const subtotal = cartItems.reduce(
  (sum, item) => sum + item.quantity * item.priceAtTheTime,
  0
);

const discount = cartItems.reduce((sum, item) => {
  const pct = item.cartProduct?.discountPercent || 0;
  return sum + item.quantity * item.priceAtTheTime * (pct / 100);
}, 0);

const delivery = 30;
const total = subtotal - discount + delivery;

  return (
    <section>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
        <h1 className="text-4xl font-extrabold mb-6 integral">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 rounded-xl p-6 shadow-sm">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.length === 0 ? (
              <div>Cart Not Found</div>
            ) : (
              cartItems.map((item) => {
                const product = item.cartProduct;
                const variant = item.variant;

                const imageUrl = variant?.variantImages?.[0]
                  ? `http://69.62.83.243:7575${variant.variantImages[0]}`
                  : product.images?.[0];

                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row justify-between items-center border rounded-lg p-4 shadow-sm gap-4"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={imageUrl}
                        alt={product.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="text-sm satosi_light">
                        <h2 className="font-semibold text-base satosi_bold">
                          {product.title}
                        </h2>

                        {variant && (
                          <div className="text-gray-500 space-y-1 text-xs sm:text-sm">
                            <p>Variant: {variant.variantName}</p>
                            <p>Color: {variant.color}</p>
                            <p>Size: {variant.size}</p>
                          </div>
                        )}

                        <p className="text-gray-500 mt-1">
                          Quantity: {item.quantity}
                        </p>
                        <p className="font-bold text-lg mt-1 satosi_bold">
                          ₹{item.priceAtTheTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-2 sm:mt-0">
                      <button
                        className="border border-gray-400 rounded-full w-8 h-8 text-lg font-medium hover:bg-gray-100"
                        onClick={() => dec(item.id, item.quantity)}
                        disabled={item.quantity === 1}
                      >
                        -
                      </button>
                      <span className="text-base font-medium">
                        {item.quantity}
                      </span>
                      <button
                        className="border border-gray-400 rounded-full w-8 h-8 text-lg font-medium hover:bg-gray-100"
                        onClick={() => inc(item.id, item.quantity)}
                      >
                        +
                      </button>
                      <button
                        className="text-red-500 ml-2 text-xl hover:text-red-600"
                        onClick={() => handleDelete(item.id)}
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="w-full h-fit border rounded-xl p-6 satosi_light">
            <h2 className="text-xl font-semibold mb-6 satosi_bold">
              Order Summary
            </h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700">Subtotal</span>
                <span className="font-semibold satosi_bold">
                  ₹{subtotal.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between text-red-500">
                <span>Product Discount</span>
                <span className="satosi_bold">‑₹{discount.toFixed(0)}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Coupon Discount</span>
                  <span className="satosi_bold">‑₹{couponDiscount.toFixed(0)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-700">Delivery Fee</span>
                <span className="font-semibold satosi_bold">₹{delivery}</span>
              </div>

              <hr className="border-t my-2" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="satosi_bold">₹{finalTotal.toFixed(0)}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 bg-gray-100 p-2 rounded-xl">
              <input
                type="text"
                placeholder="Add promo code"
                className="flex-1 bg-transparent outline-none px-2 text-sm"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button
                className="bg-black text-white px-4 py-2 rounded-lg text-sm"
                style={{ borderRadius: "100px" }}
                onClick={handleCoupon}
                disabled={!couponCode.trim()}
              >
                Apply
              </button>
            </div>

            <button
              className="bg-black text-white w-full py-3 rounded-full mt-6 text-center font-medium hover:bg-gray-800 transition"
              onClick={() => {
                navigate("/checkout", {
                  state: {
                    cartItems,
                    finalTotal,
                    couponDiscount,
                  },
                });
              }}
              style={{ borderRadius: "100px" }}
            >
              Go to Checkout →
            </button>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-black text-white rounded-xl mt-16 p-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <h3
            className="text-xl px-2 md:text-2xl font-bold text-left md:text-left"
            style={{ fontFamily: "IntegralCF, sans-serif" }}
          >
            STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="rounded-full px-5 py-3 w-full md:w-72 text-white placeholder-white border border-white"
            />
            <button
              className="bg-white text-black  px-6 py-3 font-semibold hover:bg-gray-200 transition w-full "
              style={{ borderRadius: "50px" }}
            >
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default CartPage;


















// import React, { useEffect, useState } from "react";
// import { FaTrashAlt } from "react-icons/fa";
// import Navbar from "../../../layout/Navbar";
// import Footer from "../../../layout/Footer";
// import useApi from "../../../hooks/useApi";
// import endpoints from "../../../api/endpoints";
// import { useNavigate } from "react-router-dom";

// const CartPage = () => {
//   const { get, post, del, patch } = useApi();
//   const userId = localStorage.getItem("userId");
//   const [cartItems, setCartItems] = useState([]);
//   const navigate=useNavigate()

//   useEffect(() => {
//     fetchCarts();
//   }, []);

//   const fetchCarts = async () => {
//     try {
//       const response = await get(`${endpoints.getCartByUser}/${userId}`);
//       setCartItems(response.data || []);
//     } catch (error) {
//       console.log("Error in fetching Cart", error);
//     }
//   };

//   const handleDelete = async (cartId) => {
//     try {
//       await del(`${endpoints.removeCartItem}/${cartId}`);
//       fetchCarts();
//     } catch (error) {
//       console.log("Delete Error", error);
//     }
//   };

//   const subtotal = cartItems.reduce(
//     (sum, item) => sum + item.quantity * item.priceAtTheTime,
//     0
//   );
//   const discount = cartItems.reduce((sum, item) => {
//     const pct = item.cartProduct?.discountPercent || 0;
//     return sum + item.quantity * item.priceAtTheTime * (pct / 100);
//   }, 0);
//   const delivery = 30;
//   const total = subtotal - discount + delivery;

//   const updateCartQuantity = async (cartId, newQty) => {
//     if (newQty < 1) return;
//     try {
//       await patch(`${endpoints.updateCartItem}`, {
//         quantity: newQty,
//         cartId: cartId,
//       });
//       setCartItems((prev) =>
//         prev.map((c) => (c.id === cartId ? { ...c, quantity: newQty } : c))
//       );
//     } catch (err) {
//       console.error("Qty‑update error", err);
//     }
//   };

//   const inc = (cartId, qty) => updateCartQuantity(cartId, qty + 1);
//   const dec = (cartId, qty) => updateCartQuantity(cartId, qty - 1);

//   return (
//     <section>
//       <Navbar />
//       <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
//         <h1 className="text-4xl font-extrabold mb-6 integral">Your Cart</h1>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 rounded-xl p-6 shadow-sm">
//           {/* Left: Cart Items */}
//           <div className="lg:col-span-2 space-y-6">
//             {cartItems.length === 0 ? (
//               <div>Cart Not Found</div>
//             ) : (
//               cartItems.map((item) => {
//                 const product = item.cartProduct;
//                 const variant = item.variant;

//                 const imageUrl = variant?.variantImages?.[0]
//                   ? `http://69.62.83.243:7575${variant.variantImages[0]}`
//                   : product.images?.[0];

//                 return (
//                   <div
//                     key={item.id}
//                     className="flex flex-col sm:flex-row justify-between items-center border rounded-lg p-4 shadow-sm gap-4"
//                   >
//                     <div className="flex items-center gap-4 w-full sm:w-auto">
//                       <img
//                         src={imageUrl}
//                         alt={product.title}
//                         className="w-20 h-20 object-cover rounded-lg"
//                       />
//                       <div className="text-sm satosi_light">
//                         <h2 className="font-semibold text-base satosi_bold">
//                           {product.title}
//                         </h2>

//                         {variant && (
//                           <div className="text-gray-500 space-y-1 text-xs sm:text-sm">
//                             <p>Variant: {variant.variantName}</p>
//                             <p>Color: {variant.color}</p>
//                             <p>Size: {variant.size}</p>
//                           </div>
//                         )}

//                         <p className="text-gray-500 mt-1">
//                           Quantity: {item.quantity}
//                         </p>
//                         <p className="font-bold text-lg mt-1 satosi_bold">
//                           ₹{item.priceAtTheTime}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-center gap-3 mt-2 sm:mt-0">
//                       <button
//                         className="border border-gray-400 rounded-full w-8 h-8 text-lg font-medium hover:bg-gray-100"
//                         onClick={() => dec(item.id, item.quantity)}
//                         disabled={item.quantity === 1}
//                       >
//                         -
//                       </button>
//                       <span className="text-base font-medium">
//                         {item.quantity}
//                       </span>
//                       <button
//                         className="border border-gray-400 rounded-full w-8 h-8 text-lg font-medium hover:bg-gray-100"
//                         onClick={() => inc(item.id, item.quantity)}
//                       >
//                         +
//                       </button>
//                       <button
//                         className="text-red-500 ml-2 text-xl hover:text-red-600"
//                         onClick={() => handleDelete(item.id)}
//                       >
//                         <FaTrashAlt />
//                       </button>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>

//           {/* Right: Order Summary */}
//           <div className="w-full h-fit border rounded-xl p-6 satosi_light">
//             <h2 className="text-xl font-semibold mb-6 satosi_bold">
//               Order Summary
//             </h2>
//             <div className="space-y-4 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-gray-700">Subtotal</span>
//                 <span className="font-semibold satosi_bold">
//                   ₹{subtotal.toFixed(0)}
//                 </span>
//               </div>
//               <div className="flex justify-between text-red-500">
//                 <span>Discount</span>
//                 <span className="satosi_bold">‑₹{discount.toFixed(0)}</span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-gray-700">Delivery Fee</span>
//                 <span className="font-semibold satosi_bold">₹{delivery}</span>
//               </div>
//               <hr className="border-t my-2" />
//               <div className="flex justify-between text-lg font-bold">
//                 <span>Total</span>
//                 <span className="satosi_bold">₹{total.toFixed(0)}</span>
//               </div>
//             </div>

//             <div className="mt-6 flex items-center gap-2 bg-gray-100 p-2 rounded-xl">
//               <input
//                 type="text"
//                 placeholder="Add promo code"
//                 className="flex-1 bg-transparent outline-none px-2 text-sm"
//               />
//               <button
//                 className="bg-black text-white px-4 py-2 rounded-lg text-sm"
//                 style={{ borderRadius: "100px" }}
//               >
//                 Apply
//               </button>
//             </div>

//             <button
//               className="bg-black text-white w-full py-3 rounded-full mt-6 text-center font-medium hover:bg-gray-800 transition"
//               onClick={()=>{
//                 navigate("/checkout")
                
//               }}
//               style={{ borderRadius: "100px" }}
//             >
//               Go to Checkout →
//             </button>
//           </div>
//         </div>

//         {/* Newsletter */}
//         <div className="bg-black text-white rounded-xl mt-16 p-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//           <h3
//             className="text-xl px-2 md:text-2xl font-bold text-left md:text-left"
//             style={{ fontFamily: "IntegralCF, sans-serif" }}
//           >
//             STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
//           </h3>
//           <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
//             <input
//               type="email"
//               placeholder="Enter your email address"
//               className="rounded-full px-5 py-3 w-full md:w-72 text-white placeholder-white border border-white"
//             />
//             <button
//               className="bg-white text-black  px-6 py-3 font-semibold hover:bg-gray-200 transition w-full "
//               style={{ borderRadius: "50px" }}
//             >
//               Subscribe to Newsletter
//             </button>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </section>
//   );
// };

// export default CartPage;

