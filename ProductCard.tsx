
import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isHighlighted: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isHighlighted }) => {
  const cardClasses = `
    bg-white border rounded-lg overflow-hidden text-center shadow-sm
    transition-all duration-300 ease-in-out
    hover:shadow-xl hover:-translate-y-1
    flex flex-col
    ${isHighlighted ? 'border-2 border-green-500 ring-2 ring-green-500/30' : 'border-gray-200'}
  `;

  return (
    <div className={cardClasses}>
      <img src={product.imageUrl} alt={product.name} className="w-full h-64 object-cover" />
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{product.name}</h2>
          <p className="mt-2 text-lg text-gray-500">${product.price.toFixed(2)}</p>
        </div>
        <button className="mt-4 w-full px-4 py-2 bg-green-500 text-white font-bold rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
