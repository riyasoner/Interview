import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endpoints";
import { useLocation } from "react-router-dom";



const ProductReview = () => {
  const [activeTab, setActiveTab] = useState("Rating & Reviews");
  const [showModal, setShowModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const { post, get } = useApi();
  const { state } = useLocation()
  const productId = state?.productId
  const [review, setReview] = useState([])
  const [product, setProduct] = useState(null)


  useEffect(() => {
    fectchReview();
    fetchProductById()
  }, [])

  const fectchReview = async () => {
    try {
      const response = await get(`${endpoints.getReviewsByProduct}/${productId}`);
      setReview(response.data || [])

    } catch (error) {
      console.log("Error for Fetching Review")
    }
  }
  const fetchProductById = async () => {
    try {
      const response = await get(`${endpoints.getProductById}/${productId}`);
      setProduct(response.data || {})


    } catch (error) {
      console.log("Error for Fetching Product By Id")
    }
  }



  const handleSubmitReview = async () => {
    if (!rating || !comment.trim()) {
      toast.error("Please provide both rating and comment.");
      return;
    }

    try {
      const payload = {
        productId: productId,
        rating,
        comment,
        userId: localStorage.getItem("userId"),
      };

      const res = await post(endpoints.addOrUpdateReview, payload);
      toast.success(res.message || "Review submitted successfully!");
      setShowModal(false);
      setRating(0);
      setComment("");
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };



  const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Tabs Header */}
      <div className="flex w-full gap-6 mb-8 satosi_bold">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 text-sm font-medium flex-1 text-center ${activeTab === tab
              ? "border-b-2 border-black text-black"
              : "text-gray-500"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "Product Details" && product && (
        <div className="text-gray-800 text-sm leading-relaxed space-y-6 bg-white p-6 rounded-2xl shadow-md">
          {/* Title and Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-1">{product.title}</h2>
            <p className="text-gray-500">by <span className="font-semibold">{product.brand}</span></p>
          </div>

          {/* Price & Discount */}
          <div className="flex items-center gap-3">
            <p className="text-xl font-semibold text-black">₹{product.price}</p>
            {product.discountPercent > 0 && (
              <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Features */}
          {product.features && (
            <div>
              <h3 className="font-semibold text-base mb-1">🌟 Features</h3>
              <ul className="list-disc list-inside text-gray-700">
                {JSON.parse(product.features).map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Specifications */}
          {product.specifications && (
            <div>
              <h3 className="font-semibold text-base mb-1">⚙️ Specifications</h3>
              <ul className="grid grid-cols-2 gap-2 text-gray-700">
                {Object.entries(JSON.parse(product.specifications)).map(([key, value]) => (
                  <li key={key} className="flex justify-between">
                    <span className="capitalize">{key}</span>
                    <span className="font-medium">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Category */}
          <div>
            <h3 className="font-semibold text-base mb-1">📂 Category</h3>
            <p className="text-gray-700 capitalize">{product.category?.name}</p>
          </div>

          {/* Warranty, Return, Shipping */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl">
              <h4 className="font-semibold mb-1">🛡️ Warranty</h4>
              <p className="text-gray-700">{product.warranty || "No warranty"}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <h4 className="font-semibold mb-1">🔁 Return Policy</h4>
              <p className="text-gray-700">{product.returnPolicy}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <h4 className="font-semibold mb-1">🚚 Shipping Info</h4>
              <p className="text-gray-700">{product.shippingInfo}</p>
            </div>
          </div>
        </div>
      )}



      {activeTab === "Rating & Reviews" && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold satosi_bold">
              All Reviews (451)
            </h2>
            <div className="flex gap-3">
              <button className="border px-4 py-2 rounded-full text-sm">
                Latest
              </button>
              <button
                className="bg-black text-white px-4 py-2 rounded-full text-sm"
                onClick={() => setShowModal(true)}
              >
                Write a Review
              </button>
            </div>
          </div>

        <div className="grid md:grid-cols-2 gap-6 satosi_light">
  {review.length === 0 ? (
    <div className="col-span-2 text-center py-10 bg-gray-50 rounded-xl shadow">
      <p className="text-gray-500 text-sm">😕 No reviews found for this product.</p>
    </div>
  ) : (
    review.map((review, index) => (
      <div
        key={index}
        className="border p-4 rounded-lg shadow-sm bg-white"
      >
        <div className="flex items-center justify-between">
          <div className="text-yellow-500">
            {Array.from({ length: Math.floor(review.rating) }).map((_, i) => (
              <i key={i} className="fas fa-star"></i>
            ))}
          </div>
          <i className="fas fa-ellipsis-h text-gray-400"></i>
        </div>

        <p className="font-semibold mt-2 mb-1 flex items-center gap-2">
          {review.user?.fullName || "Anonymous"}
          <span className="text-green-500 text-sm">
            <i className="fas fa-check-circle"></i>
          </span>
        </p>

        <p className="text-gray-700 text-sm">"{review.comment}"</p>
        <p className="text-gray-400 text-xs mt-2">
          Posted on {new Date(review.createdAt).toLocaleDateString()}
        </p>
      </div>
    ))
  )}
</div>


          <div className="mt-8 text-center">
            <button className="border px-6 py-2 rounded-full text-sm hover:bg-gray-100">
              Load More Reviews
            </button>
          </div>

        </>
      )}

    {activeTab === "FAQs" && (
  <div className="space-y-4 text-sm text-gray-800">
    <h2 className="text-xl font-semibold mb-4"> Frequently Asked Questions</h2>

    <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
      <p className="font-semibold text-gray-900 flex items-start gap-2">
        <i className="fas fa-question-circle text-blue-500 mt-1" />
        Is the t-shirt machine washable?
      </p>
      <p className="text-gray-600 pl-6 pt-1">
        ✅ Yes, it is completely machine washable.
      </p>
    </div>

    <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
      <p className="font-semibold text-gray-900 flex items-start gap-2">
        <i className="fas fa-question-circle text-blue-500 mt-1" />
        Will the color fade over time?
      </p>
      <p className="text-gray-600 pl-6 pt-1">
        ✅ No, it’s made with color-fast fabric that lasts long.
      </p>
    </div>

    <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
      <p className="font-semibold text-gray-900 flex items-start gap-2">
        <i className="fas fa-question-circle text-blue-500 mt-1" />
        Is it available in plus sizes?
      </p>
      <p className="text-gray-600 pl-6 pt-1">
        ✅ Yes, we have options up to 3XL.
      </p>
    </div>
  </div>
)}


      {/* Write Review Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50  flex items-center justify-center" style={{ backdropFilter: "blur(20px)" }}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Write a Review</h2>

            <label className="block mb-2 text-sm">Rating:</label>
            <div className="flex gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-2xl ${star <= rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                >
                  ★
                </button>
              ))}
            </div>

            <label className="block mb-2 text-sm">Comment:</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="w-full p-2 border rounded-md mb-4 text-sm"
              placeholder="Share your thoughts..."
            ></textarea>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm border rounded-full"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReview}
                className="px-4 py-2 text-sm bg-black text-white rounded-full"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductReview;
