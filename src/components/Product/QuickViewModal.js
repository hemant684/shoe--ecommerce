import React, { useEffect, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const handleAdd = () => {
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => {
      setIsAdding(false);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <motion.div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full z-10 overflow-hidden"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 p-4 md:p-6">
            <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded-lg" />
          </div>

          <div className="md:w-1/2 p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                <p className="text-gray-600 mt-1">{product.category}</p>
              </div>
              <button onClick={onClose} aria-label="Close quick view" className="text-gray-600 hover:text-gray-900">✕</button>
            </div>

            <p className="mt-4 text-gray-700 line-clamp-5">{product.description}</p>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-2xl font-bold text-gray-900">${product.price}</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={isAdding}
                  className={`px-4 py-2 rounded-lg font-semibold text-white ${isAdding ? 'bg-green-500 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-95'}`}>
                  {isAdding ? 'Adding...' : 'Add to cart'}
                </button>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-500">Free returns • Secure checkout</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default QuickViewModal;
