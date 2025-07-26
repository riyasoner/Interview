import React, { useEffect, useState } from "react";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import endpoints from "../../../api/endpoints";
import useApi from "../../../hooks/useApi";
import { confirmAlert } from "react-confirm-alert";
import { FaEdit, FaTrash } from "react-icons/fa";

const Checkout = () => {
    const steps = ["Cart Review", "Address Information", "Payment & Confirmation"];
    const [currentStep, setCurrentStep] = useState(0);
    const [showNewAddress, setShowNewAddress] = useState(false);
    const { post, get, del, patch } = useApi()
    const { state } = useLocation();
    const cartItems = state?.cartItems || [];
    const navigate = useNavigate()
    const finalTotal = state?.finalTotal
    const couponDiscount = state?.couponDiscount
    const couponCode = state?.couponCode
    const userId = localStorage.getItem("userId")
    console.log(cartItems)


    const [savedAddresses, setSavedAddresses] = useState([]);
    const [shippingAddressId, setShippingAddressId] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [checkoutSummary, setCheckoutSummary] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const [user,setUser]=useState(null);
    useEffect(()=>{
        const fetchUser=async()=>{
            try {
                const response=await get(`${endpoints.getUserById}/${userId}`);
                setUser(response.data || {})
                
            } catch (error) {
                console.log("error for fetching User",error)
            }
        }
        fetchUser();
    },[])



    const [newAddress, setNewAddress] = useState({
        userId: userId,
        fullName: "",
        phoneNumber: "",
        addressLine1: "",
        addressLine2: "",
        landmark: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
        type: "home",
        isDefault: true,
    });

    useEffect(() => {
        fetchAddresses();
    }, []);


    const fetchAddresses = async () => {
        try {
            const response = await get(`${endpoints.getAddressesByUser}/${userId}`);
            if (response.status) {
                setSavedAddresses(response.data);

                // Default address ko shippingAddressId me set karo
                const defaultAddress = response.data.find((addr) => addr.isDefault);
                if (defaultAddress) {
                    setShippingAddressId(defaultAddress.id);
                    setShowNewAddress(false); // saved hi dikhe
                }
            }
        } catch (error) {
            console.error("Error fetching addresses:", error);
        }
    };



    const goNext = async () => {
        if (isLoading) return;

        if (currentStep === 1) {
            
            setIsLoading(true);
            try {
                if(shippingAddressId){
                await handleCheckoutSummary(); // make sure it's async/await
                setCurrentStep(currentStep + 1);
            }else{
                    toast.error("Please Select Address")
                } // ✅ shift step increase here
            } catch (error) {
                console.error("Error in handleCheckoutSummary:", error);
            } finally {
                setIsLoading(false);
            }
        } else if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };



    const goBack = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1);
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => {
            const price = item?.variant?.price || 0;
            const discount = item?.variant?.discountPercent || 0;
            const discountedPrice = price - (price * discount) / 100;
            return total + discountedPrice * item.quantity;
        }, 0);
    };


    const subtotal = calculateSubtotal();
    const total = subtotal;

    const OrderSummary = () => {
        return (
            <div className="bg-white shadow rounded-lg p-4 md:p-6 h-fit">
                <h3 className="text-xl font-semibold mb-4 md:mb-6 satosi_bold">Order Summary</h3>
                <div className="space-y-3 text-base">
                    <div className="flex justify-between text-gray-700">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>


                    {/* Coupon Discount */}
                    {couponDiscount ? (
                        <div className="flex justify-between text-red-600">
                            <span>Coupon Discount</span>
                            <span>-₹{couponDiscount.toFixed(2)}</span>
                        </div>
                    ) : null}

                    <div className="border-t pt-4 flex justify-between text-lg font-semibold satosi_bold">
                        <span>Total</span>
                        <span>
                            ₹
                            {finalTotal
                                ? finalTotal.toFixed(2)
                                : (subtotal + shippingCost - (couponDiscount || 0)).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>
        );
    };

    const handleDeleteAddress = async (id) => {


        try {
            const response = await del(`${endpoints.deleteAddress}/${id}`); // Assuming GET for soft delete
            if (response.status) {
                toast.success("Address deleted successfully.");
                fetchAddresses();
            }
        } catch (error) {
            toast.error("Failed to delete address.");
            console.error(error);
        }
    };

    const handleDeleteClick = (id) => {
        confirmAlert({
            title: "Confirm Deletion",
            message: "Are you sure you want to delete this Category?",
            buttons: [
                {
                    label: "Yes",
                    onClick: () => handleDeleteAddress(id),
                },
                {
                    label: "No",
                },
            ],
        });
    };

    const handleEditAddress = (address) => {
        setNewAddress({ ...address });
        setShowNewAddress(true);
    };

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };






    const saveAddress = async (e) => {
        e.preventDefault();
        try {
            if (newAddress.id) {
                // Update address
                const response = await patch(`${endpoints.updateAddress}/${newAddress.id}`, newAddress);
                toast.success(response.message || "Address updated successfully!");
            } else {
                // New address
                const response = await post(endpoints.addAddress, newAddress);
                toast.success(response.message || "New address added successfully!");
            }

            fetchAddresses();
            setShowNewAddress(false);
            setNewAddress({
                userId,
                fullName: "",
                phoneNumber: "",
                addressLine1: "",
                addressLine2: "",
                landmark: "",
                city: "",
                state: "",
                postalCode: "",
                country: "India",
                type: "home",
                isDefault: true,
            });
        } catch (err) {
            toast.error("Error saving address.");
            console.error(err);
        }
    };


    const placeOrder = async () => {
        try {
            const payload = {
                userId: Number(userId),
                shippingAddressId,
                couponCode: couponCode || null,
                items: cartItems.map((item) => ({
                    productId: item.cartProduct?.id,
                    variantId: item.variant?.id,
                    quantity: item.quantity,
                    price:
                        item.variant.price -
                        (item.variant.price * item.variant.discountPercent) / 100,
                })),
            };

            // Validate checkout summary before placing order
            if (!checkoutSummary || !checkoutSummary.finalAmount) {
                toast.error("Checkout summary not available. Please try again.");
                return;
            }

            const finalAmount = parseFloat(checkoutSummary.finalAmount); // from API response

            // === COD Order Logic ===

            if (paymentMethod === "cod") {
                const response = await post(endpoints.createOrder, {
                    ...payload,
                    paymentMethod: "cod",
                    amount: finalAmount,

                });

                if (response.status) {
                    toast.success("Order placed with Cash on Delivery!");
                    console.log(response)
                    await clearCart();
                    navigate("/thankyou");

                } else {
                    toast.error(response.message || "Failed to place order");
                }
                return;
            }

            // === Razorpay Online Payment Logic ===
            if (paymentMethod === "online") {
                const isScriptLoaded = await loadRazorpayScript();
                if (!isScriptLoaded) {
                    toast.error("Razorpay SDK failed to load.");
                    return;
                }

                const orderResponse = await post(endpoints.createOrder, {
                    ...payload,
                    amount: finalAmount,
                    paymentMethod: "online",

                });
                     
               

                if (!orderResponse.status) {
                    toast.error(orderResponse.message || "Failed to initiate payment.");
                    return;
                }

                const razorpayOptions = {
                    key: orderResponse.razorpayKeyId,
                    amount: orderResponse.amount, // amount in paisa
                    currency: "INR",
                    name: "Your Store",
                    order_id: orderResponse.razorpayOrderId,
                    handler: async function (razorpayResponse) {
                        try {
                            const verifyResponse = await post(endpoints.verifyRazorpayPayment, {
                                razorpayOrderId: razorpayResponse.razorpay_order_id,
                                razorpayPaymentId: razorpayResponse.razorpay_payment_id,
                                razorpaySignature: razorpayResponse.razorpay_signature,
                                orderId: orderResponse.orderId,
                            });
                            if (verifyResponse.status) {
                            toast.success("Payment successful and order placed!");
                            await clearCart();
                            navigate("/thankyou");
                        } else {
                            toast.error("Payment verification failed.");
                        }

                            // if (verifyResponse.status) {
                            //     // Finalize Order after successful payment verification
                            //     const finalOrder = await post(endpoints.createOrder, {
                            //         ...payload,
                            //         paymentMethod: "online",
                            //         razorpayPaymentId: razorpayResponse.razorpay_payment_id,
                            //         amount: finalAmount,
                            //         initiate:false
                            //     });

                            //     if (finalOrder.status) {
                            //         toast.success("Payment successful and order placed!");
                            //         await clearCart();
                            //         navigate("/thankyou");
                            //     } else {
                            //         toast.error("Payment succeeded, but order placement failed.");
                            //     }
                            // } else {
                            //     toast.error("Payment verification failed.");
                            // }
                        } catch (err) {
                            console.error("Verification error:", err);
                            toast.error("Error verifying payment.");
                        }
                    },
                    prefill: {
                        name:user?.fullName || "Customer Name",
                        email: user?.email || "customer@example.com",
                        contact:user?.phoneNo || "9999999999",
                    },
                    theme: {
                        color: "#8A2BE2",
                    },
                };

                const rzp = new window.Razorpay(razorpayOptions);

                rzp.on("payment.failed", function (response) {
                    toast.error("Payment failed. Please try again.");
                    console.error("Payment failed:", response);
                });

                rzp.open();
                
                  if (orderResponse.status) {
                                    toast.success("Payment successful and order placed!");
                                    await clearCart();
                                    navigate("/thankyou");
                                }

            }
        } catch (error) {
            console.error("Order Error:", error);
            toast.error("Something went wrong during order placement.");
        }
    };



    const handleCheckoutSummary = async () => {
        try {
            const payload = {
                userId: Number(userId),
                shippingAddressId,
                couponCode: couponCode || null,
                items: cartItems.map((item) => ({
                    productId: item.cartProduct?.id,
                    variantId: item.variant?.id,
                    quantity: item.quantity,
                })),
            };

            const response = await post(endpoints.checkout, payload);

            if (response.status) {
                setCheckoutSummary(response); // save for Order Summary

            } else {
                toast.error(response.message || "Checkout failed.");
            }

        } catch (err) {
            console.error(err);
            toast.error("Error while generating checkout summary");
        }
    };


    const clearCart = async () => {
        try {
            for (const item of cartItems) {
                await del(`${endpoints.removeCartItem}/${item.id}`);
            }
            console.log("All items removed from cart.");
        } catch (error) {
            console.error("Error clearing cart", error);
        }
    };













    return (
        <>
           
            <div className="max-w-5xl mx-auto py-10 px-6">
                <h2 className="text-3xl font-bold mb-6 integral">Checkout</h2>

                {/* Stepper */}
                <div className="flex items-center justify-between mb-10 mt-10">
                    {steps.map((step, idx) => (
                        <div key={idx} className="flex-1 text-center relative">
                            <div
                                className={`w-10 h-10 rounded-full mx-auto flex items-center justify-center text-white font-bold ${idx === currentStep
                                    ? "bg-purple"
                                    : idx < currentStep
                                        ? "bg-green-500"
                                        : "bg-gray-300"
                                    }`}
                            >
                                {idx + 1}
                            </div>
                            <p className="mt-2 text-sm">{step}</p>
                            {idx !== steps.length - 1 && (
                                <div className="absolute top-5 right-[-50%] w-full border-t border-gray-300"></div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Step Content */}
                <div className="bg-white p-6">
                    {currentStep === 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Cart Review */}
                            <div className="bg-white shadow rounded-lg p-4 md:p-6">
                                <h3 className="text-xl font-semibold mb-4 md:mb-6 satosi_bold">
                                    Review Your Cart
                                </h3>
                                {cartItems?.map((item, index) => {
                                    const product = item?.cartProduct;
                                    const variant = item?.variant;
                                    const imageUrl = variant?.variantImages?.[0]
                                        ? `${variant.variantImages[0]}`
                                        : "https://via.placeholder.com/150";
                                    const discountedPrice =
                                        variant?.price - (variant?.price * variant?.discountPercent) / 100;

                                    return (
                                        <div
                                            key={index}
                                            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border p-4 rounded-lg mb-4"
                                        >
                                            <img
                                                src={imageUrl}
                                                alt={product?.title}
                                                className="w-24 h-24 object-cover rounded-lg"
                                            />
                                            <div className="flex-1">
                                                <p className="text-lg font-medium">{product?.title}</p>
                                                <p className="text-sm text-gray-500 mt-1">Size: {variant?.size}</p>
                                                <p className="text-sm text-gray-500">Color: {variant?.color}</p>
                                                <p className="text-sm text-gray-500">Quantity: {item?.quantity}</p>
                                            </div>
                                            <div className="text-right font-semibold text-lg text-gray-800 satosi_bold sm:self-start">
                                                ₹{discountedPrice.toFixed(2)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Order Summary */}
                            <OrderSummary />
                        </div>
                    )}

                    {currentStep === 1 && (
                        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 satosi_regular">
                            {/* Left Side - Shipping & Billing Address */}
                            <div className="md:col-span-2 w-full bg-white shadow rounded-xl">
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-4 text-purple-700 satosi_bold">
                                        Shipping & Billing Address
                                    </h3>

                                    <div className="space-y-6">
                                        {savedAddresses.map((addr) => (
                                            <div
                                                key={addr.id}
                                                className={`flex items-start justify-between gap-3 border rounded-lg p-4 shadow-sm hover:shadow transition duration-200 ${shippingAddressId === addr.id
                                                        ? "border-purple-600 bg-purple-50"
                                                        : "border-gray-200 bg-white"
                                                    }`}
                                            >
                                                <label className="flex items-start gap-3 flex-1 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="addressOption"
                                                        value={addr.id}
                                                        checked={shippingAddressId === addr.id}
                                                        onChange={() => {
                                                            setShippingAddressId(addr.id);
                                                            setShowNewAddress(false);
                                                        }}
                                                        className="mt-1 accent-purple-700"
                                                    />
                                                    <div className="text-sm space-y-0.5">
                                                        <p className="font-semibold text-gray-800">{addr.fullName}</p>
                                                        <p className="text-gray-600">{addr.city}</p>
                                                        <p className="text-gray-600">
                                                            {addr.addressLine1}, {addr.state} {addr.postalCode}, {addr.country}
                                                        </p>
                                                        <p className="text-gray-600">{addr.phoneNumber}</p>
                                                    </div>
                                                </label>

                                                <div className="flex flex-col items-end gap-1 mt-1">
                                                    <button
                                                        className="text-blue-500 hover:text-blue-700 text-base transition-transform hover:scale-105"
                                                        onClick={() => handleEditAddress(addr)}
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        className="text-red-500 hover:text-red-700 text-base transition-transform hover:scale-105"
                                                        onClick={() => handleDeleteClick(addr.id)}
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}


                                        <label className="flex items-center gap-3 border rounded-xl p-4 shadow hover:shadow-md bg-white cursor-pointer transition duration-300">
                                            <input
                                                type="radio"
                                                name="addressOption"
                                                value="new"
                                                checked={showNewAddress}
                                                onChange={() => setShowNewAddress(true)}
                                                className="accent-purple-700"
                                            />
                                            <span className="text-sm font-medium">Add New Address</span>
                                        </label>

                                        {showNewAddress && (
                                            <div className="mt-2">
                                                <form className="space-y-4">
                                                    <div className="grid sm:grid-cols-2 gap-4">
                                                        <input
                                                            type="text"
                                                            placeholder="Full Name"
                                                            className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                            value={newAddress.fullName}
                                                            onChange={(e) =>
                                                                setNewAddress({ ...newAddress, fullName: e.target.value })
                                                            }
                                                        />
                                                        <input
                                                            type="text"
                                                            placeholder="Phone Number"
                                                            className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                            value={newAddress.phoneNumber}
                                                            onChange={(e) =>
                                                                setNewAddress({ ...newAddress, phoneNumber: e.target.value })
                                                            }
                                                        />
                                                    </div>

                                                    <input
                                                        type="text"
                                                        placeholder="Address Line 1"
                                                        className="border border-gray-300 rounded-xl p-3  w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                        value={newAddress.addressLine1}
                                                        onChange={(e) =>
                                                            setNewAddress({ ...newAddress, addressLine1: e.target.value })
                                                        }
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Address Line 2"
                                                        className="border border-gray-300 mt-4 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                        value={newAddress.addressLine2}
                                                        onChange={(e) =>
                                                            setNewAddress({ ...newAddress, addressLine2: e.target.value })
                                                        }
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Landmark"
                                                        className="border border-gray-300 rounded-xl mt-4 p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                        value={newAddress.landmark}
                                                        onChange={(e) =>
                                                            setNewAddress({ ...newAddress, landmark: e.target.value })
                                                        }
                                                    />

                                                    <div className="grid sm:grid-cols-2 gap-4">
                                                        <input
                                                            type="text"
                                                            placeholder="City"
                                                            className="border border-gray-300 rounded-xl mt-4 p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                            value={newAddress.city}
                                                            onChange={(e) =>
                                                                setNewAddress({ ...newAddress, city: e.target.value })
                                                            }
                                                        />
                                                        <input
                                                            type="text"
                                                            placeholder="State"
                                                            className="border border-gray-300 rounded-xl mt-4 p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                            value={newAddress.state}
                                                            onChange={(e) =>
                                                                setNewAddress({ ...newAddress, state: e.target.value })
                                                            }
                                                        />
                                                    </div>

                                                    <div className="grid sm:grid-cols-2 gap-4">
                                                        <input
                                                            type="text"
                                                            placeholder="Postal Code"
                                                            className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                            value={newAddress.postalCode}
                                                            onChange={(e) =>
                                                                setNewAddress({ ...newAddress, postalCode: e.target.value })
                                                            }
                                                        />
                                                        <select
                                                            className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm transition"
                                                            value={newAddress.type}
                                                            onChange={(e) =>
                                                                setNewAddress({ ...newAddress, type: e.target.value })
                                                            }
                                                        >
                                                            <option value="home">Home</option>
                                                            <option value="office">Office</option>
                                                        </select>
                                                    </div>

                                                    <button
                                                        className="mt-4 button text-white px-5 py-2.5 rounded-xl shadow hover:bg-purple-700 transition duration-300"
                                                        onClick={saveAddress}
                                                    >
                                                        Save Address
                                                    </button>
                                                </form>
                                            </div>
                                        )}

                                    </div>
                                </div>
                            </div>

                            {/* Right Side - Order Summary */}
                            {/* <div className="md:col-span-1">
                                <OrderSummary />
                            </div> */}
                        </div>
                    )}




                    {currentStep === 2 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 satosi_regular">
                            {/* Payment Section */}
                            <div className="md:col-span-2 bg-white shadow rounded-lg p-6">
                                <h3 className="text-xl font-semibold mb-6 satosi_bold">
                                    Payment & Final Review
                                </h3>

                                {/* Payment Method */}
                                <div className="mb-6">
                                    <h4 className="text-lg font-semibold mb-4">Select Payment Method</h4>
                                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                value="cod"
                                                name="paymentMethod"
                                                checked={paymentMethod === "cod"}
                                                onChange={() => setPaymentMethod("cod")}
                                                className="accent-purple-600"
                                            />
                                            Cash on Delivery
                                        </label>

                                        <label className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                value="online"
                                                name="paymentMethod"
                                                checked={paymentMethod === "online"}
                                                onChange={() => setPaymentMethod("online")}
                                                className="accent-purple-600"
                                            />
                                            Pay Online
                                        </label>
                                    </div>
                                </div>

                                {/* Confirm Button */}
                                <div className="mt-6">
                                    <button
                                        onClick={placeOrder}
                                        className="bg-green-600 text-white px-6 py-3 rounded-lg text-base hover:bg-green-700 transition"
                                    >
                                        Confirm & Pay
                                    </button>
                                </div>
                            </div>

                            {/* Order Summary Section (Design same as you provided) */}
                            <div className="bg-white shadow rounded-lg p-4 md:p-6 h-fit">
                                <h3 className="text-xl font-semibold mb-4 md:mb-6 satosi_bold">
                                    Order Summary
                                </h3>
                                <div className="space-y-3 text-base">

                                    {/* Subtotal */}
                                    <div className="flex justify-between text-gray-700">
                                        <span>Subtotal</span>
                                        <span>₹{checkoutSummary?.totalAmount}</span>
                                    </div>

                                    {/* Coupon Discount */}
                                    {parseFloat(checkoutSummary?.discount) > 0 && (
                                        <div className="flex justify-between text-red-600">
                                            <span>Coupon Discount</span>
                                            <span>-₹{parseFloat(checkoutSummary?.discount).toFixed(2)}</span>
                                        </div>
                                    )}

                                    {/* Shipping Fee */}
                                    <div className="flex justify-between text-gray-700">
                                        <span>Shipping</span>
                                        <span>₹{checkoutSummary?.shippingFee}</span>
                                    </div>

                                    {/* Total */}
                                    <div className="border-t pt-4 flex justify-between text-lg font-semibold satosi_bold">
                                        <span>Total</span>
                                        <span>₹{checkoutSummary?.finalAmount}</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    )}


                </div>

                {/* Buttons */}

                <div className="flex justify-between mt-6">
                    {currentStep !== 0 && (
                        <button
                            className="px-4 py-2 bg-gray-200 rounded"
                            onClick={goBack}
                        >
                            Back
                        </button>
                    )}

                    {currentStep !== steps.length - 1 && (
                        <button onClick={goNext} disabled={isLoading}
                            className="px-4 py-2 button rounded"
                        >
                            {isLoading ? "Please wait..." : "Next"}
                        </button>
                    )}

                </div>
            </div>
            
        </>
    );
};

export default Checkout;
