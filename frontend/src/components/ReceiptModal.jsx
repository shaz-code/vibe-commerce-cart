import React from 'react';
import { FiX } from 'react-icons/fi';

export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Order Confirmed!</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-4">Receipt ID: {receipt.receiptId}</p>
        <p className="mb-2"><strong>Name:</strong> {receipt.name}</p>
        <p className="mb-4"><strong>Email:</strong> {receipt.email}</p>
        <div className="border-t pt-3">
          {receipt.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span>{item.product.name} × {item.qty}</span>
              <span>${(item.product.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="border-t mt-3 pt-3 flex justify-between font-bold">
          <span>Total:</span>
          <span>${receipt.total.toFixed(2)}</span>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Ordered on: {new Date(receipt.timestamp).toLocaleString()}
        </p>
      </div>
    </div>
  );
}