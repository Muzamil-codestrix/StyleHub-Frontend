import { useContext } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import products from "../data/products";
import "../styles/ProductDetails.css";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Get addToCart from CartContext
  const { addToCart } = useContext(CartContext);

  // Find the selected product
  const product = products.find((item) => item.id === Number(id));

  // If product is not found
  if (!product) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Product Not Found</h1>
      </div>
    );
  }

  const handleCart = () => {
    addToCart(product);
    navigate("/cart");

    // <Navigate to={"/cart"} />;
  };

  return (
    <div className="product-details">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <h1>{product.title}</h1>

        <p className="category">{product.category}</p>

        <h2>₹{product.price}</h2>

        <p>
          Premium quality {product.title}. Comfortable, stylish and made with
          high-quality materials. Perfect for everyday use.
        </p>

        <div className="buttons">
          <button className="cart-btn" onClick={() => handleCart()}>
            Add To Cart
          </button>

          <button className="buy-btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
