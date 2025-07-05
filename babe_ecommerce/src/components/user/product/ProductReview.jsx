import React, { useState } from "react";

const reviews = [
  {
    name: "Samantha D.",
    rating: 5,
    date: "August 14, 2023",
    content:
      "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It’s become my favorite go-to shirt.",
  },
  {
    name: "Alex M.",
    rating: 5,
    date: "August 15, 2023",
    content:
      "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch.",
  },
  {
    name: "Ethan R.",
    rating: 4,
    date: "August 16, 2023",
    content:
      "A must-have for good design lovers. The minimalistic pattern caught my eye, and the fit is perfect.",
  },
];

const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

const ProductReview = () => {
  const [activeTab, setActiveTab] = useState("Rating & Reviews");

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Tabs Header */}
     <div className="flex w-full gap-6 mb-8 satosi_bold">
  {tabs.map((tab) => (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`pb-2 text-sm font-medium flex-1 text-center ${
        activeTab === tab
          ? "border-b-2 border-black text-black"
          : "text-gray-500"
      }`}
    >
      {tab}
    </button>
  ))}
</div>


      {/* Tabs Content */}
      {activeTab === "Product Details" && (
        <div className="text-gray-700 text-sm leading-relaxed">
          <p>
            This t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric,
            it offers superior comfort and modern style. Whether you're out for a casual walk or
            attending a gathering, this tee fits every vibe.
          </p>
        </div>
      )}

      {activeTab === "Rating & Reviews" && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold satosi_bold">All Reviews (451)</h2>
            <div className="flex gap-3">
              <button className="border px-4 py-2 rounded-full text-sm" style={{borderRadius:"100px"}}>Latest</button>
              <button className="bg-black text-white px-4 py-2 rounded-full text-sm" style={{borderRadius:"100px"}}>
                Write a Review
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 satosi_light">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="border p-4 rounded-lg shadow-sm bg-white"
              >
                <div className="flex items-center justify-between">
                  <div className="text-yellow-500">
                    {Array.from({ length: Math.floor(review.rating) }).map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                    {review.rating % 1 !== 0 && (
                      <i className="fas fa-star-half-alt"></i>
                    )}
                  </div>
                  <i className="fas fa-ellipsis-h text-gray-400"></i>
                </div>

                <p className="font-semibold mt-2 mb-1 flex items-center gap-2">
                  {review.name}
                  <span className="text-green-500 text-sm">
                    <i className="fas fa-check-circle"></i>
                  </span>
                </p>
                <p className="text-gray-700 text-sm">"{review.content}"</p>
                <p className="text-gray-400 text-xs mt-2">
                  Posted on {review.date}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button className="border px-6 py-2 rounded-full text-sm hover:bg-gray-100">
              Load More Reviews
            </button>
          </div>
        </>
      )}

      {activeTab === "FAQs" && (
        <div className="text-sm text-gray-700 space-y-4">
          <div>
            <p><strong>Q:</strong> Is the t-shirt machine washable?</p>
            <p><strong>A:</strong> Yes, it is completely machine washable.</p>
          </div>
          <div>
            <p><strong>Q:</strong> Will the color fade over time?</p>
            <p><strong>A:</strong> No, it’s made with color-fast fabric that lasts long.</p>
          </div>
          <div>
            <p><strong>Q:</strong> Is it available in plus sizes?</p>
            <p><strong>A:</strong> Yes, we have options up to 3XL.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductReview;
