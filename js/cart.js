import { getProductById } from "./products.js";

const CART_KEY = "motobugs-cart";

// read the cart: an array like [{ id: 1, qty: 2 }]
export const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];

const saveCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

export const addToCart = (id, qty = 1) => {
  const cart = getCart();
  const product = getProductById(id);
  const item = cart.find((i) => i.id === id);

  if (item) {
    item.qty = Math.min(item.qty + qty, product.stock);
  } else {
    cart.push({ id, qty: Math.min(qty, product.stock) });
  }
  saveCart(cart);
};

export const setQty = (id, qty) => {
  const cart = getCart();
  const product = getProductById(id);
  const item = cart.find((i) => i.id === id);
  item.qty = Math.min(Math.max(qty, 1), product.stock);
  saveCart(cart);
};

export const removeFromCart = (id) => {
  saveCart(getCart().filter((i) => i.id !== id));
};

export const clearCart = () => localStorage.removeItem(CART_KEY);