import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "React Course", price: 29 },
  { id: 2, name: "Python Bootcamp", price: 39 },
  { id: 3, name: "SQL Guide", price: 19 },
];

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function updateQty(id, delta) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0) // Auto-remove when qty hits 0
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <h4>Products</h4>
      {PRODUCTS.map((p) => (
        <div key={p.id} style={{ display: "flex", gap: "8px", marginBottom: "6px" }}>
          <span>{p.name} (${p.price})</span>
          <button onClick={() => addToCart(p)}>Add</button>
        </div>
      ))}

      <h4>Cart (Total: ${total})</h4>
      {cart.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={{ display: "flex", gap: "8px", marginBottom: "6px" }}>
            <span>{item.name}</span>
            <button onClick={() => updateQty(item.id, -1)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item.id, 1)}>+</button>
          </div>
        ))
      )}
    </div>
  );
}

export default ShoppingCart;