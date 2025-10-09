// ChocoChill-Frontend/src/components/OrderSummary.jsx

import React from 'react';
import { createOrder } from '../api/chocoChillApi';

const OrderSummary = ({ cart, setCart }) => {
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleRemoveItem = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("The cart is empty!");
      return;
    }

    const orderPayload = {
      orderItems: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        priceAtSale: item.price
      })),
      totalAmount: calculateTotal(),
      // status, employeeId, etc., would be added here
    };

    try {
      // Assuming your Spring Boot backend has a /api/orders endpoint
      const newOrder = await createOrder(orderPayload); 
      alert(`Order #${newOrder.id} successfully processed!`);
      setCart([]); // Clear the cart on successful checkout
    } catch (error) {
      console.error(error);
      alert('Error processing order. See console for details.');
    }
  };

  return (
    <div className="order-summary">
      <h3>Current Order</h3>
      <div className="cart-list">
        {cart.length === 0 ? (
          <p className="empty-cart">No items added yet.</p>
        ) : (
          cart.map(item => (
            <div key={item.id} className="cart-item">
              <span className="item-details">{item.name} x {item.quantity}</span>
              <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
              <button onClick={() => handleRemoveItem(item.id)} className="remove-btn">
                X
              </button>
            </div>
          ))
        )}
      </div>
      
      <div className="order-total">
        <h4>Total: </h4>
        <h4>${calculateTotal().toFixed(2)}</h4>
      </div>
      
      <button className="checkout-btn" onClick={handleCheckout} disabled={cart.length === 0}>
        Process Payment
      </button>
    </div>
  );
};

export default OrderSummary;