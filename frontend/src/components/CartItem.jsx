import React from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { removeFromCart } = useCart();

  return (
    <div className="flex items-center justify-between border-b py-3">
      <div className="flex items-center gap-3">
        <img src={item.product.image} alt="" className="w-16 h-16 object-cover rounded" />
        <div>
          <h4 className="font-medium">{item.product.name}</h4>
          <p className="text-sm text-gray-600">${item.product.price} × {item.qty}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <p className="font-semibold">${(item.product.price * item.qty).toFixed(2)}</p>
        <button
          onClick={() => removeFromCart(item._id)}
          className="text-red-600 hover:text-red-800"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
}