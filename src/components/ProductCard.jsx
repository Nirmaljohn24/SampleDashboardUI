import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">
      <figure>
        <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{product.name}</h2>
        <p className="text-sm text-gray-500">Category: {product.category}</p>
      </div>
    </div>
  );
}
