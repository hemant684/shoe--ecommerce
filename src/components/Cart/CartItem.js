import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [qty, setQty] = useState(item.quantity);

  useEffect(() => {
    setQty(item.quantity);
  }, [item.quantity]);

  const handleQuantityChange = (newQuantity) => {
    const q = Math.max(1, Math.floor(newQuantity));
    setQty(q);
    updateQuantity(item.id, q);
  };

  const handleRemove = () => {
    if (window.confirm('Remove this item from your cart?')) {
      removeFromCart(item.id);
    }
  };

  return (
    <div className="flex items-center space-x-4 border-b border-gray-200 py-4">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 object-cover rounded-md"
      />

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
        <p className="text-gray-600">${item.price}</p>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          aria-label={`Decrease quantity of ${item.name}`}
          className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
        >
          -
        </button>

        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value === '' ? '' : parseInt(e.target.value))}
          onBlur={() => handleQuantityChange(qty)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleQuantityChange(qty);
            }
          }}
          className="w-16 text-center border rounded-md px-2 py-1"
          aria-label={`Quantity for ${item.name}`}
        />

        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          aria-label={`Increase quantity of ${item.name}`}
          className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
        >
          +
        </button>
      </div>

      <div className="text-right">
        <p className="text-lg font-semibold text-gray-900">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800 text-sm mt-1"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;