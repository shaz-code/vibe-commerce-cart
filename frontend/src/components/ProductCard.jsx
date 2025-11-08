import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />
      <h3 className="mt-3 font-semibold text-lg">{product.name}</h3>
      <p className="text-xl font-bold text-blue-600">${product.price.toFixed(2)}</p>
      <button
        onClick={() => addToCart(product._id)}
        className="mt-3 btn btn-primary w-full flex items-center justify-center gap-2"
      >
        <FiShoppingCart /> Add to Cart
      </button>
    </div>
  );
}