import React, { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import EmptyCart from "../pages/EmptyCart";
import NewsLetter from "../newsletter/NewsLetter";
import { confirmAlert } from "react-confirm-alert";

const CartPage = () => {
  const { get, post, del, patch } = useApi();
  const userId = localStorage.getItem("userId");
  const [cartItems, setCartItems] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);
  const [baseTotal, setBaseTotal] = useState(0);
  const [couponId, setCouponId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCarts();
  }, []);

  // const fetchCarts = async () => {
  //   try {
  //     const response = await get(`${endpoints.getCartByUser}/${userId}`);
  //     setCartItems(response.data || []);
  //   } catch (error) {
  //     console.log("Error in fetching Cart", error);
  //   }
  // };
  const fetchCarts = async () => {
    const userId = localStorage.getItem("userId");

    if (userId) {
      // Logged-in: Get cart from backend
      try {
        const response = await get(`${endpoints.getCartByUser}/${userId}`);
        setCartItems(response.data || []);
      } catch (error) {
        console.log("Error in fetching Cart", error);
      }
    } else {
      // Guest: Get cart from localStorage
      const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
      console.log(guestCart)

      const normalizedCart = guestCart.map((item, index) => {
        const variant = item.variants?.[0] || item.variants || item.variant || null;

        return {
          id: item.id, // temporary ID
          quantity: item.quantity || 1,
          priceAtTheTime: variant?.price || item.price,
          cartProduct: item, // mimic backend response
          variant: variant,
          stock: variant?.stock || item.stock || 0,
        };
      });

      setCartItems(normalizedCart);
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
    const total = subtotal - discount;

    setBaseTotal(total);

    if (couponDiscount === 0) {
      setFinalTotal(total);
    }
  }, [cartItems]);

  const handleDelete = async (id) => {
    console.log(id)
    const userId = localStorage.getItem("userId");

    if (userId) {
      // Logged-in user
      try {
        await del(`${endpoints.removeCartItem}/${id}`);
         toast.success("Item removed from cart");
        fetchCarts();
      } catch (error) {
        console.log("Delete Error", error);
      }
    } else {
      // Guest user
      const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
     

     
      const updatedCart = guestCart.filter((item) => {
        return item.id !== id;
      });

     

      localStorage.setItem("guestCart", JSON.stringify(updatedCart));

      fetchCarts();
      toast.success("Item removed from guest cart");
    }
  };


  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this Discount?",
      buttons: [
        {
          label: "Yes",
          onClick: () => handleDelete(id),
        },
        {
          label: "No",
        },
      ],
    });
  };

  const updateCartQuantity = async (cartId, newQty) => {
    if (newQty < 1) return;

    const item = cartItems.find(c => c.id === cartId);
    const stock = item?.variant?.stock ?? item?.stock ?? 0;

    if (newQty > stock) {
      toast.error("Out of Stock: Only " + stock + " items available");
      return;
    }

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
    const total = subtotal - discount;

    const payload = {
      userId,
      code: couponCode,
      totalAmount: total,
    };

    try {
      const response = await post(endpoints.applyCoupon, payload);
      toast.success(response.message || "Coupon applied successfully");

      setCouponDiscount(parseFloat(response.discount || 0));
      setFinalTotal(parseFloat(response.finalAmount || total));
      setCouponId(response.couponId || null); updateCartQuantity
      fetchCarts();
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
  const total = subtotal - discount;


  const isAnyItemOutOfStock = cartItems?.some(
    item =>
      item?.stock === 0 ||
      item?.variant?.stock === 0
  );

  return (
    <section>

      <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
        <h1 className="text-4xl font-extrabold mb-6 ">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 rounded-xl p-6 shadow-sm">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.length === 0 ? (
              <EmptyCart />
            ) : (
              cartItems.map((item) => {
                const product = item.cartProduct;
                const variant = item.variant;
                const imageUrl = variant?.variantImages?.[0]
                  ? `${variant.variantImages[0]}`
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
                        className="w-40 h-40 object-cover rounded-lg"
                      />
                      <div className="text-sm ">
                        <h2 className="font-semibold text-base ">
                          {product.title}
                        </h2>
                        {variant && (
                          <div className="text-gray-500 grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:text-sm mt-1">
                            <p>Variant: {variant?.variantName}</p>
                            <p>Color: {variant?.color}</p>
                            <p>Size: {variant?.size}</p>
                            <p>In stock: {variant?.stock ?? item?.stock}</p>
                          </div>
                        )}

                        <p className="text-gray-500 mt-1">
                          Quantity: {item.quantity}
                        </p>
                        <p className="font-bold text-lg mt-1 ">
                          ₹{item.priceAtTheTime * item.quantity}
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
                        onClick={() => handleDeleteClick(item.id)}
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
          <div className="w-full h-fit border rounded-xl p-6 ">
            <h2 className="text-xl font-semibold mb-6 ">
              Order Summary
            </h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700">Subtotal</span>
                <span className="font-semibold ">
                  ₹{subtotal.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between text-red-500">
                <span>Product Discount</span>
                <span className="">‑₹{discount.toFixed(0)}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Coupon Discount</span>
                  <span className="">‑₹{couponDiscount.toFixed(0)}</span>
                </div>
              )}

              <hr className="border-t my-2" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="">₹{finalTotal.toFixed(0)}</span>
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
                className="button text-white px-4 py-2 rounded-lg text-sm"
                style={{ borderRadius: "100px" }}
                onClick={handleCoupon}
                disabled={!couponCode.trim()}
              >
                Apply
              </button>
            </div>

            {/* <button
              className="button text-white w-full py-3 rounded-full mt-6 text-center font-medium hover:bg-gray-800 transition"
              onClick={() => {
                if(cartItems.length>0){
                   navigate("/checkout", {
                  state: {
                    cartItems,
                    finalTotal,
                    couponDiscount,
                    couponCode,
                    discount
                  },
                });
                  
                }else{
                  return toast.error("Cart is Empty")
                }
               
              }}
              style={{ borderRadius: "100px" }}
            >
              Go to Checkout →
            </button> */}

            <button
              className={`w-full py-3 rounded-full mt-6 text-center font-medium transition ${isAnyItemOutOfStock
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "button text-white hover:bg-gray-800"
                }`}
              style={{ borderRadius: "100px" }}
              disabled={isAnyItemOutOfStock}
              onClick={() => {
                if (!userId) {
                  return navigate("/login")
                }
                if (isAnyItemOutOfStock) {
                  toast.error("Some items in your cart are out of stock");
                  return;
                }

                if (cartItems.length > 0) {
                  navigate("/checkout", {
                    state: {
                      cartItems,
                      finalTotal,
                      couponDiscount,
                      couponCode,
                      discount,
                    },
                  });
                } else {
                  toast.error("Cart is Empty");
                }
              }}
            >
              Go to Checkout →
            </button>

            {isAnyItemOutOfStock && (
              <span className="text-gray-500 text-sm italic block mt-2">
                Some items in your cart are out of stock
              </span>
            )}

            {/* {isAnyItemOutOfStock && (
              <span className="text-gray-500 text-sm italic block mt-2">Some items are out of stock</span>
            )} */}
          </div>
        </div>

        {/* Newsletter */}
        <NewsLetter />
      </div>

    </section>
  );
};

export default CartPage;
