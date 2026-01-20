import React from 'react';
import { useParams } from 'react-router-dom';
import ProductDetails from '../components/Product/ProductDetails';
import shoesData from '../data/shoes.json';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const product = shoesData.find(shoe => shoe.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ProductDetails product={product} />
    </div>
  );
};

export default ProductDetailsPage;
