import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../../context/CartContext';
import OptimizedImage from '../Common/OptimizedImage';
import shoesData from '../../data/shoes.json';
import ProductCard from './ProductCard';

const ProductDetails = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  const images = product.images && product.images.length ? product.images : [product.image];

  const prev = () => setCurrentIndex((idx) => (idx - 1 + images.length) % images.length);
  const next = () => setCurrentIndex((idx) => (idx + 1) % images.length);

  useEffect(() => {
    setCurrentIndex(0); // reset when product changes
  }, [product.id]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, images.length]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart({ ...product, selectedSize, selectedColor });
  };

  // related products by same category (exclude current)
  const related = shoesData.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Carousel */}
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden shadow-md bg-gray-100" ref={carouselRef}>
            <OptimizedImage
              src={images[currentIndex]}
              alt={`${product.name} - ${currentIndex + 1}`}
              className="w-full h-96 object-cover"
            />

            <button aria-label="Previous image" onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow hover:bg-white">
              ‹
            </button>
            <button aria-label="Next image" onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow hover:bg-white">
              ›
            </button>
          </div>

          <div className="flex gap-3">
            {images.map((img, i) => (
              <button key={i} onClick={() => setCurrentIndex(i)} aria-label={`Show image ${i + 1}`} className={`w-20 h-20 rounded-md overflow-hidden border ${i === currentIndex ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'} bg-gray-100`}>
                <OptimizedImage src={img} alt={`${product.name} thumb ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 ml-2">
                ({product.rating}) • {product.reviews} reviews
              </span>
            </div>

            <p className="text-2xl font-bold text-gray-900 mb-2">
              ${product.price}
            </p>
            <p className="text-sm text-gray-500">{product.inStock ? 'In stock' : 'Out of stock'}</p>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Description
            </h2>
            <p className="text-gray-600">{product.description}</p>
          </div>

          {/* Color & Size Selection */}
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-sm text-gray-700 mb-2 font-medium">Color</h3>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select color ${color}`}
                    className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'ring-2 ring-blue-300' : 'border-gray-200'}`}>
                    <span className="sr-only">{color}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm text-gray-700 mb-2 font-medium">Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md text-sm font-medium ${
                      selectedSize === size
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors text-lg font-medium"
          >
            Add to Cart
          </button>

          {/* Reviews stub */}
          <div className="mt-4 bg-gray-50 p-4 rounded-md">
            <h4 className="font-semibold">Reviews</h4>
            <p className="text-sm text-gray-600 mt-2">Average rating: <strong>{product.rating}</strong> ({product.reviews} reviews)</p>
            <div className="mt-3 space-y-3">
              <div className="bg-white p-3 rounded-md shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Jane D.</div>
                  <div className="text-xs text-gray-400">4.5</div>
                </div>
                <p className="text-sm text-gray-600 mt-1">Great fit and comfortable for daily runs.</p>
              </div>

              <div className="bg-white p-3 rounded-md shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Alex P.</div>
                  <div className="text-xs text-gray-400">5.0</div>
                </div>
                <p className="text-sm text-gray-600 mt-1">Love the cushioning — highly recommend.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
