import "../styles/Cart.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h1 className="cart-title">🛒 Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">Your cart is empty</div>
      ) : (
        cart.map((product, index) => (
          <div key={index} className="cart-item">
            <img src={product.image} alt={product.title} />

            <div className="cart-info">
              <h3>{product.title}</h3>
              <p className="cart-price">₹{product.price}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
