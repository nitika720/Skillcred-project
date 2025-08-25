
import React from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  highlightedProducts: string[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, highlightedProducts }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isHighlighted={highlightedProducts.includes(product.name)}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
