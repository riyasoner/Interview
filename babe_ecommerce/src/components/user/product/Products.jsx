import React from 'react'
const products = [
  {
    id: 1,
    title: "T-shirt with Tape Details",
    image: "/photo/Tshirt.png",
    rating: 4.6,
    price: 120,
  },
  {
    id: 2,
    title: "Skinny Fit Jeans",
    image: "/photo/jeans.png",
    rating: 3.5,
    price: 240,
    oldPrice: 260,
  },
  {
    id: 3,
    title: "Checkered Shirt",
    image: "/photo/shirt.png",
    rating: 4.5,
    price: 180,
  },
  {
    id: 4,
    title: "Sleeve Striped T-shirt",
    image: "/photo/tshirt-o.png",
    rating: 3.4,
    price: 130,
    oldPrice: 160,
  },
];

function Products() {
  return (
    <section id="newarrivals" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Heading */}
          <h2 className="text-4xl font-bold mb-10 text-center" style={{ fontFamily: "IntegralCF,sans-serif" }}>NEW ARRIVALS</h2>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="border   rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-52 object-cover mb-4 rounded-lg"
                />
                <h3 className="font-medium text-gray-800 mb-1" style={{ fontFamily: "satosi_bold", fontSize: "20px" }}>{product.title}</h3>

                {/* Rating */}
                <div className="flex items-center text-yellow-500 text-sm mb-1">
                  {"⭐".repeat(Math.floor(product.rating))}
                  <span className="ml-1 text-gray-500">({product.rating})</span>
                </div>

                {/* Price */}
                <div className="text-lg font-semibold text-gray-900">
                  ${product.price}
                  {product.oldPrice && (
                    <span className="ml-2 text-sm line-through text-red-500">
                      ${product.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            ))}

          </div>
          <div className=''>
          <div className="text-center mt-4">
            <a className="text-center " style={{ textDecoration: "none", color: "black" }}>View All</a>
          </div>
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
      </section>
  )
}

export default Products