import { getProductById } from "./products.js";



// Codigo hecho con la ayuda de claude Maneja el guardado del carrito en Local Storore y se llama desde single-product y cards.

const CART_KEY = "motobugs-cart";

// read the cart: an array like [{ id: 1, qty: 2 }]
export const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];

export const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
   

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
  const item = cart.find((i) => i.id === id);
  item.qty = qty;
  saveCart(cart);
};


export const removeFromCart = (id) => {
  saveCart(getCart().filter((i) => i.id !== id));
};

export const clearCart = () => localStorage.removeItem(CART_KEY);

export const getCartCount = () => {
  let count = 0;
  getCart().forEach((item) => {
    count += item.qty;
  });
  return count;
};

  
export const updateCartBadge = () => {
const POPUP_CART_BADGE = document.getElementById("popup-cart-badge");
const CART_BADGE = document.getElementById("cart-badge");


  if (!CART_BADGE) return; // index.html has no cart link

  const count = getCartCount();
  CART_BADGE.textContent = count;
  POPUP_CART_BADGE.textContent = count;

  if (count > 0) {
    CART_BADGE.classList.add("cart__badge--visible");
    POPUP_CART_BADGE.classList.add("cart__badge--visible");
  } else {
    CART_BADGE.classList.remove("cart__badge--visible");
     POPUP_CART_BADGE.classList.remove("cart__badge--visible");
  }
};



// fin de codigo hecho con claude
