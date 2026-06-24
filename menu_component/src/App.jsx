import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 899,
    rating: "4.8 ★",
    category: "Audio",
    image:
      "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2lyZWxlc3MlMjBoZWFkcGhvbmV8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1299,
    rating: "4.7 ★",
    category: "Wearables",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 650,
    rating: "4.9 ★",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 750,
    rating: "4.6 ★",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 1450,
    rating: "4.8 ★",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 6,
    name: "Earphone",
    price: 150,
    rating: "4.9 ★",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=1289&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    name: "Eyeglass",
    price: 50000,
    rating: "4.9 ★",
    category: "Wearables",
    image:
      "https://plus.unsplash.com/premium_photo-1733892954342-8c7944436b89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZGlnaXRhbCUyMGhlYWx0aCUyMGV5ZWdsYXNzfGVufDB8fDB8fHww",
  },
  {
    id: 8,
    name: "cute computer",
    price: 11999,
    rating: "4.9 ★",
    category: "Computers",
    image:
      "https://plus.unsplash.com/premium_photo-1687892170417-f9a11a402ef7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 9,
    name: "Pink Computer",
    price: 30999,
    rating: "4.9 ★",
    category: "Computers",
    image:
      "https://plus.unsplash.com/premium_photo-1687980926645-078823e966a6?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 10,
    name: "Purple Computer",
    price: 20999,
    rating: "4.9 ★",
    category: "Computers",
    image:
      "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNvbXB1dGVyc3xlbnwwfHwwfHx8MA%3D%3D",
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  function addToCart(product, qty) {
    const foundItem = cart.find((item) => item.id === product.id);

    if (foundItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + qty }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty }]);
    }
  }

  function changeCartQty(id, change) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + change }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function chooseCategory(category) {
    setSelectedCategory(category);
    setShowCategories(false);
  }

  return (
    <div className="page">
      <header className="navbar">
        <h1>ELECTRONICS SHOP</h1>

        <div className="nav-buttons">
          <div className="category-area">
            <button
              className="browse-btn"
              onClick={() => setShowCategories(!showCategories)}
            >
              Browse Category
            </button>

            {showCategories && (
              <div className="category-menu">
                <button onClick={() => chooseCategory("All")}>
                  All Products
                </button>

                <button onClick={() => chooseCategory("Audio")}>
                  Audio
                </button>

                <button onClick={() => chooseCategory("Wearables")}>
                  Wearables
                </button>

                <button onClick={() => chooseCategory("Accessories")}>
                  Accessories
                </button>

                <button onClick={() => chooseCategory("Computers")}>
                  Computers
                </button>
              </div>
            )}
          </div>

          <button className="cart-top-btn" onClick={() => setShowCart(true)}>
            🛒 Cart: {cartCount}
          </button>
        </div>
      </header>

      <p className="selected-text">
        Showing: {selectedCategory}
      </p>

      <main className="menu-container">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </main>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>🛒 Your Cart</h2>

              <button
                className="close-btn"
                onClick={() => setShowCart(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">
                No electronics in your cart yet.
              </p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-info">
                      <h3>{item.name}</h3>
                      <p>₱{item.price}</p>

                      <div className="cart-controls">
                        <button onClick={() => changeCartQty(item.id, -1)}>
                          −
                        </button>

                        <span>{item.qty}</span>

                        <button onClick={() => changeCartQty(item.id, 1)}>
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      className="delete-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}

                <div className="total-box">
                  <h3>Total: ₱{totalPrice}</h3>
                  <button className="checkout-btn">CHECKOUT</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, addToCart }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="food-card">
      <img
        src={product.image}
        alt={product.name}
        className="food-image"
      />

      <div className="food-details">
        <h2>{product.name}</h2>
        <p className="price">₱{product.price}</p>
        <p className="rating">{product.rating}</p>
      </div>

      <div className="quantity-box">
        <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>

        <span>{qty}</span>

        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <button
        className="add-btn"
        onClick={() => addToCart(product, qty)}
      >
        ADD TO CART
      </button>
    </div>
  );
}

export default App;