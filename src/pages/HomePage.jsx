import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import products from "../data/products";
import "../styles/Home.css";

function HomePage() {
  const [search, setSearch] = useState("");
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // ======================================================
  // CHANGE:
  // Moved the console.log into useEffect().
  // This runs once when the HomePage component loads.
  // ======================================================
  useEffect(() => {
    console.log("========== HOME PAGE ==========");
    console.log("Stored Token:", localStorage.getItem("token"));
    console.log("Stored Email:", localStorage.getItem("email"));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>STYLEHUB</h1>
          <p>Fashion that defines you.</p>

          <button className="shop-btn">Shop Now</button>

          <input
            className="search-bar"
            type="text"
            placeholder="Search for shoes, bags, dresses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <h2 className="section-title">Shop By Category</h2>

        <div className="categories">
          <div className="category-card">
            <span>👟</span>
            <h3>Shoes</h3>
          </div>

          <div className="category-card">
            <span>👕</span>
            <h3>Men</h3>
          </div>

          <div className="category-card">
            <span>👗</span>
            <h3>Women</h3>
          </div>

          <div className="category-card">
            <span>👜</span>
            <h3>Bags</h3>
          </div>

          <div className="category-card">
            <span>⌚</span>
            <h3>Watches</h3>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section>
        <h2 className="section-title">🔥 Trending Products</h2>

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <div key={`${product.id}-${index}`} className="product-card">

              <Link
                to={`/product/${product.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <img src={product.image} alt={product.title} />

                <div className="info">
                  <p className="brand">{product.brand}</p>
                  <h3>{product.title}</h3>
                  <div className="rating">⭐⭐⭐⭐☆</div>
                  <p className="price">₹{product.price}</p>
                </div>
              </Link>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                <button
                  className="btn"
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                >
                  Add To Cart
                </button>

                <Link to={`/product/${product.id}`}>
                  <button className="btn">View Product</button>
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* OFFER */}
      <section className="offer">
        <h2>🎉 BIG FASHION SALE</h2>
        <p>Flat 60% OFF on Premium Brands</p>
        <button>Shop Collection</button>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Subscribe to our Newsletter</h2>
        <p>Get latest offers directly in your inbox.</p>

        <input type="email" placeholder="Enter Email" />

        <button>Subscribe</button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2>StyleHub</h2>
        <p>Premium Fashion Store</p>
        <p>© 2026 All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default HomePage;