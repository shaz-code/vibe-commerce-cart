// frontend/src/shaz.js

const API_BASE = "http://localhost:5000/api/cart";

// Get Cart
export async function getCart() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error("Failed to fetch cart");
  return res.json();
}

// Add to Cart
export async function addToCart(item) {
  if (!item.productId || !item.name || !item.price) {
    throw new Error("❌ Missing productId, name, or price — cannot add to cart");
  }
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...item, qty: 1 }),
  });
  if (!res.ok) throw new Error("Failed to add to cart");
  return res.json();
}

// Decrement from Cart
export async function decrementFromCart(productId) {
  const res = await fetch(`${API_BASE}/decrement`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  if (!res.ok) throw new Error("Failed to decrement item");
  return res.json();
}

// Remove from Cart
export async function removeFromCart(productId) {
  const res = await fetch(`${API_BASE}/${productId}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to remove item");
  return res.json();
}

// Checkout
export async function checkoutCart() {
  const res = await fetch(`${API_BASE}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error("Checkout failed");
  return res.json();
}
