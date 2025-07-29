import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import Navbar from "../../../layout/Navbar";
import Footer from "../../../layout/Footer";
import { FaArrowLeft } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";
import { toast } from "react-toastify";

// Badge utility
const getStatusBadge = (status) => {
    const map = {
        pending: "bg-gray-100 text-gray-600 border border-gray-300",
        packed: "bg-blue-100 text-blue-700 border border-blue-200",
        shipped: "bg-purple-100 text-purple-700 border border-purple-200",
        outfordelivery: "bg-orange-100 text-orange-700 border border-orange-200",
        delivered: "bg-green-100 text-green-700 border border-green-300",
        cancelled: "bg-red-100 text-red-700 border border-red-300",
    };
    return map[status?.toLowerCase()] || "bg-yellow-100 text-yellow-700 border border-gray-300";
};

// Tracking timeline
const OrderTracking = ({ steps, setShowModel }) => (
    <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-700 text-lg">Order Tracking</h4>
            <button className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition duration-200"
                onClick={() => {
                    setShowModel(true)
                }}
            >
                Cancel
            </button>
        </div>

        <div className="relative pl-6">
            <div className="absolute left-3 top-2 bottom-0 w-0.5 bg-gray-200"></div>
            {steps.map((step, index) => (
                <div key={index} className="relative mb-6 flex items-start gap-3 z-10">
                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-bold bg-white text-gray-600 border-gray-300">
                        {step.completed ? <FaCheck className="text-green-600" size={10} /> : index + 1}
                    </div>
                    <div>
                        <p className={`text-sm font-semibold ${step.completed ? "text-gray-800" : "text-gray-500"}`}>
                            {step.label}
                        </p>
                        <p className="text-xs text-gray-400">
                            {step.date ? new Date(step.date).toLocaleString("en-IN") : "Pending"}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const OrderDetailsPage = () => {
    const { id } = useParams();
    const { get } = useApi();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [showModel, setShowModel] = useState(false)
    const [trackingSteps, setTrackingSteps] = useState([]);
    const { patch } = useApi();

    const [cancelReason, setCancelReason] = useState("");



    const handleCancelOrder = async () => {
        try {
            const response = await patch(`${endpoints.cancelOrder}/${id}`, {
                reason: cancelReason,
            });
            toast.success(response.message)
            console.log("Order cancelled:", response.data);
            setShowModel(false);
            fetchOrder(); // Refresh order status
        } catch (error) {
            console.error("Cancel error:", error);
            toast.error(error.message)
        }
    };



    useEffect(() => {
        fetchOrder();
    }, []);

    const fetchOrder = async () => {
        try {
            const response = await get(`${endpoints.getOrderById}/${id}`);
            const data = response.data;
            setOrder(data);

            const {
                orderStatus,
                paymentStatus,
                createdAt,
                shippedAt,
                deliveredAt,
                updatedAt,
            } = data;

            // Step priority order
            const statusOrder = ["placed", "shipped", "delivered", "cancelled", "refunded"];
            const currentStatusIndex = statusOrder.indexOf(orderStatus);

            const steps = [];

            // Step 1: Placed
            steps.push({
                label: "Placed",
                date: createdAt,
                completed: currentStatusIndex >= statusOrder.indexOf("placed"),
            });

            // Step 2: Shipped
            steps.push({
                label: "Shipped",
                date: shippedAt,
                completed: currentStatusIndex >= statusOrder.indexOf("shipped"),
            });

            // Step 3: Delivered
            steps.push({
                label: "Delivered",
                date: deliveredAt,
                completed: currentStatusIndex >= statusOrder.indexOf("delivered"),
            });

            // Step 4: Cancelled
            if (orderStatus === "cancelled") {
                steps.push({
                    label: "Cancelled",
                    date: updatedAt,
                    completed: true,
                });
            }

            // Step 5: Refunded (optional)
            if (paymentStatus === "refunded") {
                steps.push({
                    label: "Refunded",
                    date: updatedAt,
                    completed: true,
                });
            }

            setTrackingSteps(steps);
        } catch (error) {
            console.error("Error fetching order:", error);
        } finally {
            setLoading(false);
        }
    };



    if (loading) return <p className="text-center py-10">Loading Order Details...</p>;
    if (!order) return <p className="text-center py-10 text-gray-600">Order not found.</p>;

    const {
        createdAt,
        packedAt,
        shippedAt,
        outForDeliveryAt,
        deliveredAt,
        orderStatus,
        items = [],
        finalAmount,
        discount,
        shippingFee,
        paymentMethod,
        paymentStatus,
        razorpayOrderId,
        razorpayPaymentId,
        shippingAddress,
        user,
    } = order;

    // const trackingSteps = [
    //     { label: "placed", date: createdAt, completed: false },
    //     // { label: "Packed", date: packedAt, completed: !!packedAt },
    //     { label: "Shipped", date: shippedAt, completed: true },
    //     // { label: "Out for Delivery", date: outForDeliveryAt, completed: !!outForDeliveryAt },
    //     { label: "Delivered", date: deliveredAt, completed: !!deliveredAt },
    // ];

    return (
        <>

            <div className="min-h-screen bg-gray-50 flex flex-col">

                <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-10">
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 active:bg-gray-400 transition-colors"
                        >
                            <FaArrowLeft size={14} />
                            Back
                        </button>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Details</h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Status:{" "}
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(orderStatus)}`}>
                            {orderStatus}
                        </span>
                    </p>

                    {/* Customer */}
                    <div className="bg-white p-4 rounded-xl border shadow-sm mb-6">
                        <p className="text-sm text-gray-700">
                            <strong>Customer:</strong> {user?.fullName} ({user?.email})
                        </p>
                    </div>

                    {/* Address */}
                    <div className="bg-white p-4 rounded-xl border shadow-sm mb-6">
                        <h4 className="font-semibold text-gray-800 mb-2">Shipping Address</h4>
                        <p className="text-sm text-gray-700 leading-6">
                            {shippingAddress?.fullName} ({shippingAddress?.phoneNumber})<br />
                            {shippingAddress?.addressLine1}<br />
                            {shippingAddress?.city}, {shippingAddress?.state} - {shippingAddress?.postalCode}<br />
                            {shippingAddress?.country}
                        </p>
                    </div>

                    {/* Items */}
                    <div className="text-right">
                        {order?.suborder?.trackingUrl ? (
                            <a
                                href={order.suborder.trackingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 underline hover:text-blue-800"
                            >
                                View Details
                            </a>
                        ) : (
                            <p className="text-gray-400">No tracking link</p>
                        )}
                    </div>

                    <div className="  grid gap-5 mb-8">
                        {items.map((item) => {
                            const { product = {}, variant = {} } = item;
                            return (
                                <div
                                    key={item.id}
                                    className="flex flex-col sm:flex-row gap-4 items-start sm:items-center border border-gray-100 rounded-xl p-4 shadow-sm"
                                >
                                    <img
                                        src={`${import.meta.env.VITE_APP_API_BASE_URL}/${variant?.variantImages?.[0]}`}
                                        alt={product?.title}
                                        className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                                    />

                                    <div className="flex-1">
                                        <h3 className="text-base font-semibold text-gray-900">{product?.title}</h3>
                                        <p className="text-sm text-gray-600">
                                            Size: <span className="text-black font-medium">{variant?.size}</span> | Color:{" "}
                                            <span className="text-black font-medium">{variant?.color}</span>
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            Quantity: <span className="text-black font-medium">{item.quantity}</span>
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-sm font-bold text-gray-900">₹{item.price}</p>
                                    </div>

                                </div>
                            );
                        })}
                    </div>

                    {/* Summary */}
                    <div className="bg-white rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 shadow-inner border mb-8">
                        <div className="flex items-center justify-between">
                            <span>Discount</span>
                            <span className="font-bold text-black">₹{discount}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Shipping Fee</span>
                            <span className="font-bold text-black">₹{shippingFee}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Total Paid</span>
                            <span className="font-bold text-black">₹{finalAmount}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Payment</span>
                            <span className="capitalize font-bold text-black">
                                {paymentMethod} ({paymentStatus})
                            </span>
                        </div>
                    </div>

                    {/* Tracking */}
                    <OrderTracking steps={trackingSteps} setShowModel={setShowModel} />
                </main>

                {showModel && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-lg relative">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Cancel Order</h3>

                            <label className="block mb-2 text-sm text-gray-700">Reason for cancellation</label>
                            <textarea
                                rows={3}
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                                value={cancelReason}
                                onChange={(e) => setCancelReason(e.target.value)}
                                placeholder="Enter reason..."
                            />

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowModel(false)}
                                    className="px-4 py-2 text-sm rounded bg-gray-200 hover:bg-gray-300 text-gray-700"
                                >
                                    Close
                                </button>
                                <button
                                    onClick={handleCancelOrder}
                                    disabled={!cancelReason.trim()}
                                    className="px-4 py-2 text-sm rounded bg-red-500 hover:bg-red-600 text-white disabled:opacity-50"
                                >
                                    Confirm Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}



            </div>

        </>
    );
};

export default OrderDetailsPage;
