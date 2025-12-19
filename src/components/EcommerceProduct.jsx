import { Fragment, useMemo, useState } from "react";
import "./EcommerceProduct.css";

/* --------------------------- Sample Product Data --------------------------- */
const PRODUCTS = [
  { id: "p1", name: "Wireless Mouse", category: "Electronics", price: 39.9 },
  { id: "p2", name: "Mechanical Keyboard", category: "Electronics", price: 89.9 },
  { id: "p3", name: "Water Bottle 1L", category: "Lifestyle", price: 12.5 },
  { id: "p4", name: "Notebook A5", category: "Stationery", price: 6.9 },
  { id: "p5", name: "Desk Lamp", category: "Home", price: 24.9 },
  { id: "p6", name: "T-Shirt Basic", category: "Fashion", price: 19.9 },
  { id: "p7", name: "Running Shoes", category: "Fashion", price: 79.0 },
  { id: "p8", name: "Coffee Mug", category: "Home", price: 9.5 },
];

function formatMoney(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
  }).format(n);
}

export default function EcommerceProduct() {
  // Day 11: useState with list filtering
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  // Day 6: State management for cart
  // cart item: { id, name, price, qty }
  const [cart, setCart] = useState([]);

  const categories = useMemo(() => {
    const set = new Set(PRODUCTS.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredProducts = useMemo(() => {
    const max = maxPrice === "" ? null : Number(maxPrice);

    return PRODUCTS.filter((p) => {
      const matchCategory = category === "All" ? true : p.category === category;
      const matchPrice = max == null || Number.isNaN(max) ? true : p.price <= max;
      return matchCategory && matchPrice;
    });
  }, [category, maxPrice]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((x) => x.id === product.id);
      if (exists) {
        return prev.map((x) => (x.id === product.id ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  // Day 6: dynamic total price
  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [cart]);

  return (
    <div className="shopPage">
      <div className="shopCard">
        <header className="header">
          <div>
            <h2 className="title">Ecommerce Product List</h2>
            <p className="subtitle">Filter products and add them to your cart.</p>
          </div>

          <div className="totalBox">
            <span className="totalLabel">Total</span>
            <span className="totalValue">{formatMoney(totalPrice)}</span>
          </div>
        </header>

        {/* Filters (Day 11) */}
        <section className="filters">
          <div className="field">
            <label className="label">Category</label>
            <select
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="label">Max Price</label>
            <input
              className="input"
              type="number"
              min="0"
              step="0.01"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="e.g. 50"
            />
          </div>

          <button className="btn btnSecondary" type="button" onClick={() => { setCategory("All"); setMaxPrice(""); }}>
            Reset Filters
          </button>
        </section>

        <main className="layout">
          {/* Product List (Day 5: List Rendering) */}
          <section className="panel">
            <h3 className="panelTitle">Products</h3>

            {filteredProducts.length === 0 ? (
              <p className="empty">No products match your filters.</p>
            ) : (
              <ul className="list">
                {filteredProducts.map((p) => (
                  <li className="item" key={p.id}>
                    <div className="itemInfo">
                      <div className="itemName">{p.name}</div>
                      <div className="itemMeta">
                        <span className="tag">{p.category}</span>
                        <span className="price">{formatMoney(p.price)}</span>
                      </div>
                    </div>

                    <button className="btn" type="button" onClick={() => addToCart(p)}>
                      Add to Cart
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Cart List (Day 9: React Fragment with List Rendering) */}
          <section className="panel">
            <h3 className="panelTitle">Cart</h3>

            {cart.length === 0 ? (
              <p className="empty">Your cart is empty.</p>
            ) : (
              <ul className="list">
                {cart.map((item) => (
                  <Fragment key={item.id}>
                    <li className="cartItem">
                      <div className="itemInfo">
                        <div className="itemName">{item.name}</div>
                        <div className="itemMeta">
                          <span className="price">{formatMoney(item.price)}</span>
                          <span className="muted">
                            Subtotal: {formatMoney(item.price * item.qty)}
                          </span>
                        </div>
                      </div>

                      <div className="cartActions">
                        <button
                          className="qtyBtn"
                          type="button"
                          onClick={() => changeQty(item.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="qty">{item.qty}</span>
                        <button
                          className="qtyBtn"
                          type="button"
                          onClick={() => changeQty(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>

                        <button
                          className="linkDanger"
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                    <div className="divider" />
                  </Fragment>
                ))}
              </ul>
            )}

            <div className="totalRow">
              <span className="totalText">Total:</span>
              <span className="totalNum">{formatMoney(totalPrice)}</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
