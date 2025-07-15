import React, { useState } from "react";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import { useLocation } from "react-router-dom";



const Checkout = () => {

const steps = ["Cart Review", "Address Information", "Payment & Confirmation"];
    const [currentStep, setCurrentStep] = useState(0);
    const [showNewAddress, setShowNewAddress] = useState(false)
    const {state}=useLocation();
    const cartItems=state?.cartItems;
    console.log("Cart Items",cartItems)
    const goNext = () => {
        if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
    };

    const goBack = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1);
    };

    return (
        <>
        <Navbar/>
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
            <div className="bg-white  p-6">
                {currentStep === 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Cart Review */}
                        <div className="bg-white shadow rounded-lg p-4 md:p-6">
                            <h3 className="text-xl font-semibold mb-4 md:mb-6 satosi_bold">
                                Review Your Cart
                            </h3>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border p-4 rounded-lg">
                                <img
                                    src="https://picsum.photos/200/300"
                                    alt="Product"
                                    className="w-24 h-24 object-cover rounded-lg"
                                />
                                <div className="flex-1">
                                    <p className="text-lg font-medium">Product Name</p>
                                    <p className="text-sm text-gray-500 mt-1">Size: S, M</p>
                                    <p className="text-sm text-gray-500">Color: Red</p>
                                    <p className="text-sm text-gray-500">Quantity: 2</p>
                                </div>
                                <div className="text-right font-semibold text-lg text-gray-800 satosi_bold sm:self-start">
                                    $850.44
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white shadow rounded-lg p-4 md:p-6 h-fit">
                            <h3 className="text-xl font-semibold mb-4 md:mb-6 satosi_bold">
                                Order Summary
                            </h3>
                            <div className="space-y-3 text-base">
                                <div className="flex justify-between text-gray-700">
                                    <span>Subtotal</span>
                                    <span>$850.44</span>
                                </div>
                                <div className="flex justify-between text-gray-700">
                                    <span>Shipping</span>
                                    <span>$10.00</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between text-lg font-semibold satosi_bold">
                                    <span>Total</span>
                                    <span>$860.44</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}



                {currentStep === 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 satosi_regular">
                        {/* Left: Address Selection */}
                        <div className="bg-white shadow rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 satosi_bold">Shipping & Billing Address</h3>

                            <div className="space-y-5">
                                {/* Saved Address */}
                                <label className="flex items-start gap-4 border rounded-lg p-4 cursor-pointer hover:border-purple-600 transition">
                                    <input
                                        type="radio"
                                        name="addressOption"
                                        value="saved"
                                        checked={!showNewAddress}
                                        onChange={() => setShowNewAddress(false)}
                                        className="mt-1 accent-purple-700"
                                    />
                                    <div className="">
                                        <p className="font-semibold">Riya Soner</p>
                                        <p className="text-sm text-gray-600">Indore</p>
                                        <p className="text-sm text-gray-600">
                                            Indore, Madhya Pradesh 452006, India
                                        </p>
                                        <p className="text-sm text-gray-600">07809394733</p>
                                    </div>
                                </label>

                                {/* Add New Address */}
                                <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:border-purple-600 transition">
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

                                {/* New Address Inputs */}
                                {showNewAddress && (
                                    <div className="mt-2 space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                placeholder="Full Name"
                                                className="border rounded-lg p-2 w-full focus:outline-purple-600"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Phone Number"
                                                className="border rounded-lg p-2 w-full focus:outline-purple-600"
                                            />
                                        </div>

                                        <input
                                            type="text"
                                            placeholder="Address Line 1"
                                            className="border rounded-lg p-2 w-full focus:outline-purple-600"
                                        />

                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                placeholder="City"
                                                className="border rounded-lg p-2 w-full focus:outline-purple-600"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Zip Code"
                                                className="border rounded-lg p-2 w-full focus:outline-purple-600"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right: Order Summary */}
                        <div className="bg-white shadow rounded-lg p-6 h-fit satosi_regular">
                            <h3 className="text-xl font-semibold mb-4 satosi_bold">Order Summary</h3>
                            <div className="space-y-3 text-base">
                                <div className="flex justify-between text-gray-700">
                                    <span>Subtotal</span>
                                    <span>$850.44</span>
                                </div>
                                <div className="flex justify-between text-gray-700">
                                    <span>Shipping</span>
                                    <span>$10.00</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between text-lg font-semibold satosi_bold">
                                    <span>Total</span>
                                    <span>$860.44</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}



                {currentStep === 2 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 satosi_regular">
                        {/* Payment Section (Left 2/3) */}
                        <div className="md:col-span-2 bg-white shadow rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-6 satosi_bold">Payment & Final Review</h3>

                            {/* Payment Method */}
                            <div className="mb-6">
                                <h4 className="text-lg font-semibold mb-4">Select Payment Method</h4>
                                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                                    {["Credit Card", "PayPal", "Cash on Delivery"].map((method, idx) => (
                                        <label
                                            key={idx}
                                            className="border rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer hover:border-purple-600 transition"
                                        >
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value={method}
                                                className="accent-purple-700"
                                                defaultChecked={idx === 0}
                                            />
                                            <span className="text-sm font-medium">{method}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Card Inputs */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Card Number"
                                    className="border rounded p-2 w-full"
                                />
                                <input
                                    type="text"
                                    placeholder="Card Name"
                                    className="border rounded p-2 w-full"
                                />
                                <input
                                    type="text"
                                    placeholder="Expiry Date (MM/YY)"
                                    className="border rounded p-2 w-full"
                                />
                                <input
                                    type="text"
                                    placeholder="CVV"
                                    className="border rounded p-2 w-full"
                                />
                            </div>

                            {/* Promo Code */}
                            <div className="mt-6">
                                <h4 className="text-lg font-semibold mb-2">Promo Code</h4>
                                <div className="flex flex-col sm:flex-row gap-2">
                                    <input
                                        type="text"
                                        placeholder="Enter promo code"
                                        className="border rounded p-2 w-full"
                                    />
                                    <button className="bg-purple text-white px-4 py-2 rounded hover:bg-purple-800">
                                        Apply
                                    </button>
                                </div>
                            </div>

                            {/* Confirm Button */}
                            <div className="mt-6">
                                <button className="bg-green-600 text-white px-6 py-3 rounded-lg text-base hover:bg-green-700 transition" style={{borderRadius:"10px"}}>
                                    Confirm & Pay
                                </button>
                            </div>
                        </div>

                        {/* Order Summary (Right 1/3) */}
                        <div className="bg-white shadow rounded-lg p-6 h-60  ">
                            <h3 className="text-xl font-semibold mb-4 satosi_bold">Order Summary</h3>
                            <div className="space-y-3 text-base">
                                <div className="flex justify-between text-gray-700">
                                    <span>Subtotal</span>
                                    <span>$850.44</span>
                                </div>
                                <div className="flex justify-between text-gray-700">
                                    <span>Shipping</span>
                                    <span>$10.00</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between text-lg font-semibold satosi_bold">
                                    <span>Total</span>
                                    <span>$860.44</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-6">
                <button
                    className="px-4 py-2 bg-gray-200 rounded"
                    onClick={goBack}
                    disabled={currentStep === 0}
                >
                    Back
                </button>
                <button
                    className="px-6 py-2 bg-purple text-white rounded hover:bg-purple-800"
                    onClick={goNext}
                    disabled={currentStep === steps.length - 1}
                >
                    Next
                </button>
            </div>
            
        </div>
        <Footer/>
        </>
    );
};

export default Checkout;
