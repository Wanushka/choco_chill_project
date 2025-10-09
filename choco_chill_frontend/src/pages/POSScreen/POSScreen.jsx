// ChocoChill-Frontend/src/pages/POSScreen/POSScreen.jsx

import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../../api/chocoChillApi';
import ProductCard from '../../components/ProductCard';
import OrderSummary from '../../components/OrderSummary';

// Placeholder for Product Management page (can be empty initially)
const POSScreen = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    getProducts();
  }, []);

  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  if (loading) return <div>Loading ChocoChill Data...</div>;

  return (
    <div className="pos-layout" style={{ display: 'flex', height: 'calc(100vh - 50px)' }}>
      {/* Product Grid (Flex item 1) */}
      <div style={{ flex: 2, padding: '20px', overflowY: 'auto' }}>
        <h2>Flavors & Toppings</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>

      {/* Order Summary (Flex item 2) */}
      <div style={{ flex: 1, borderLeft: '1px solid #ccc', padding: '20px', background: '#f9f9f9' }}>
        <OrderSummary cart={cart} setCart={setCart} />
      </div>
    </div>
  );
};

export default POSScreen;