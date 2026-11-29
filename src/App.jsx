import { useState } from "react";
import ProductList from "./components/ProductList";
import { products } from "./components/Data";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const addToCart = (name) => setCart([...cart, name]);

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = filter === "All" || p.category === filter;
    return matchSearch && matchCat;
  });

  return (
    <div className="app">
      <header>
        <h1>🛍️ MyShop</h1>
        <input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="cart-btn">🛒 Cart ({cart.length})</button>
      </header>

      <div className="banner">
        <h2>Summer Sale - Up to 40% OFF 🔥</h2>
        <p>Free Delivery All Over Pakistan</p>
      </div>

      <div className="filters">
        {["All", "Fashion", "Electronics", "Beauty"].map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={filter === c ? "active" : ""}>{c}</button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((p) => (
          <ProductList key={p.id} img={p.img} name={p.name} price={p.price} oldPrice={p.oldPrice} rating={p.rating} category={p.category} onAdd={addToCart} />
        ))}
      </div>

      <footer>© 2026 MyShop - Made in Lahore ❤️</footer>
    </div>
  );
}
export default App;