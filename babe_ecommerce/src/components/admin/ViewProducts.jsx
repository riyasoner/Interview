import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useApi from '../../hooks/useApi';
import endpoints from '../../api/endpoints';

function ViewProducts() {
  const { id } = useParams();
  const { get } = useApi();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProductById();
  }, []);

  const fetchProductById = async () => {
    try {
      const response = await get(`${endpoints.getProductById}/${id}`);
      setProduct(response.data || {});
    } catch (error) {
      console.error("Error fetching product by ID:", error.message);
    }
  };

  if (!product) return <div className="p-6 text-center">Loading...</div>;

  const parsedFeatures = product.features ? JSON.parse(product.features) : [];
  const parsedSpecifications = product.specifications ? JSON.parse(product.specifications) : {};

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Title */}
      <h2 className="text-3xl font-bold mb-6">{product.title}</h2>

      {/* Product Images */}
      <div className="flex flex-wrap gap-4 mb-8">
        {product.images?.map((img, idx) => (
          <img key={idx} src={img} alt={`product-${idx}`} className="w-44 h-44 object-cover rounded shadow" />
        ))}
      </div>

      {/* Product Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-xl font-semibold mb-4">Basic Info</h3>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Category:</strong> {product.category?.name}</p>
          <p><strong>SKU:</strong> {product.sku}</p>
          <p><strong>Status:</strong> {product.status}</p>
          <p><strong>Stock:</strong> {product.stock}</p>
          <p><strong>Price:</strong> ₹{product.price}</p>
          <p><strong>Discount:</strong> {product.discountPercent}%</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-xl font-semibold mb-4">Other Details</h3>
          <p><strong>Warranty:</strong> {product.warranty}</p>
          <p><strong>Return Policy:</strong> {product.returnPolicy}</p>
          <p><strong>Shipping Info:</strong> {product.shippingInfo}</p>
          <p><strong>Added By:</strong> {product.addedBy}</p>
          <p><strong>Slug:</strong> {product.slug}</p>
          <p><strong>Created At:</strong> {new Date(product.createdAt).toLocaleString()}</p>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white p-4 rounded shadow mb-8">
        <h3 className="text-xl font-semibold mb-2">Description</h3>
        <p>{product.description}</p>
      </div>

      {/* Features */}
      {parsedFeatures.length > 0 && (
        <div className="bg-white p-4 rounded shadow mb-8">
          <h3 className="text-xl font-semibold mb-2">Features</h3>
          <ul className="list-disc pl-6">
            {parsedFeatures.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Specifications */}
      {Object.keys(parsedSpecifications).length > 0 && (
        <div className="bg-white p-4 rounded shadow mb-8">
          <h3 className="text-xl font-semibold mb-2">Specifications</h3>
          <ul className="list-disc pl-6">
            {Object.entries(parsedSpecifications).map(([key, value], idx) => (
              <li key={idx}><strong>{key}:</strong> {value}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Variants */}
      {product.variants?.length > 0 && (
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-xl font-semibold mb-4">Variants</h3>
          {product.variants.map((variant, idx) => (
            <div key={idx} className="border-t pt-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p><strong>Variant Name:</strong> {variant.variantName}</p>
                  <p><strong>Color:</strong> {variant.color}</p>
                  <p><strong>Size:</strong> {variant.size}</p>
                  <p><strong>Storage:</strong> {variant.storage}</p>
                </div>
                <div>
                  <p><strong>SKU:</strong> {variant.sku}</p>
                  <p><strong>Price:</strong> ₹{variant.price}</p>
                  <p><strong>Discount:</strong> {variant.discountPercent}%</p>
                  <p><strong>Stock:</strong> {variant.stock}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-2">
                {variant.images?.map((img, i) => (
                  <img key={i} src={img} alt={`variant-${i}`} className="w-32 h-32 object-cover rounded shadow" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewProducts;
