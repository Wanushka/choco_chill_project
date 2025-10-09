// ChocoChill-Frontend/src/components/ProductCard.jsx

import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <h4 className="product-name">{product.name}</h4>
      <p className="product-description">{product.description}</p>
      <div className="product-footer">
        <span className="product-price">${product.price ? product.price.toFixed(2) : '0.00'}</span>
        <button className="add-button" onClick={() => onAddToCart(product)}>
          Add 🥄
        </button>
      </div>
    </div>
  );
};

export default ProductCard;