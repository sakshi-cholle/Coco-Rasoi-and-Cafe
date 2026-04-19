import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart</h2>
        <div className="cart-empty-box">
          <p className="cart-empty-icon">🛒</p>
          <p className="cart-empty">Your cart is empty</p>
          <Link to="/menu" className="cart-shop-btn">Browse Menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {/* ITEMS */}
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <div className="cart-details">
            <h4>{item.name}</h4>
            <p className="price">₹{item.price} each</p>
            <p className="subtotal">Subtotal: ₹{item.price * item.quantity}</p>
          </div>

          <div className="cart-qty">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          </div>

          <div className="cart-actions">
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}

      {/* ORDER SUMMARY */}
      <div className="cart-summary">
        <div className="summary-row">
          <span>Total</span>
          <span>₹{cartTotal}</span>
        </div>
        <div className="summary-row">
          <span>Delivery</span>
          <span className="free-text">Free</span>
        </div>
        <hr className="summary-hr" />
        <div className="summary-row summary-total">
          <span>Grand Total</span>
          <span>₹{cartTotal}</span>
        </div>

        <button
          className="place-order-btn"
          onClick={() => { clearCart(); alert("Order placed! Thank you for ordering from Coco Rasoi and Cafe!"); }}
        >
          Place Order
        </button>

        <Link to="/menu" className="continue-shopping">← Continue Ordering</Link>
      </div>
    </div>
  );
}

export default Cart;
