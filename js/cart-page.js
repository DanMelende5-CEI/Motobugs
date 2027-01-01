import {
  getCart,
  setQty,
  clearCart,
  removeFromCart,
  saveCart,
} from "./add-cart.js";
import { getProductById } from "./products.js";
import { PRICE_FORMAT } from "./format.js";
import { setupQuantity } from "./quantity.js";

const CART_GRID = document.getElementById("cart-grid");
const CLEAR_CART = document.getElementById("clear-cart");
const EMPTY_CART_PAGE = "empty-cart.html";
const ORDER_SUMMARY = document.getElementById("order-summary");
const DISCOUNT_FORM = document.getElementById("discount-form");
const DISCOUNT_INPUT = document.getElementById("discount");
const DISCOUNT_CODE = "MOTOBUG";

let discountApplied = false;

const CART_HEADER = `
  <div class="cart__row">
    <div class="eyebrow light-text">Bike</div>
    <div class="eyebrow light-text">Unit</div>
    <div class="eyebrow light-text">Qty</div>
    <div class="eyebrow light-text">Subtotal</div>
    <div></div>
  </div>
`;

// one row = one bike in the cart
const createCartRow = (item, product) => `
  <div class="cart__row">
    <div class="cart__img">
      <picture>
        <source srcset="${product.image}.avif" type="image/avif" />
        <source srcset="${product.image}.webp" type="image/webp" />
        <img src="${product.image}.jpg" alt="${product.name}" width="800" height="600" loading="lazy" />
      </picture>
      <a href="product.html?id=${product.id}" title="See ${product.name}">${product.name}</a>
    </div>

    <div class="unit__price">${PRICE_FORMAT.format(product.price)}</div>

    <div class="qty">
      <button id="minus-${product.id}" type="button" class="qty__btn qty__btn--minus" aria-label="Decrease quantity" title="Decrease quantity">−</button>
      <input id="qty-${product.id}" class="qty__input" type="number" value="${item.qty}" aria-label="Quantity" readonly />
      <button id="plus-${product.id}" type="button" class="qty__btn qty__btn--plus" aria-label="Increase quantity" title="Increase quantity">+</button>
    </div>

    <div id="subtotal-${product.id}" class="cart__subtotal">${PRICE_FORMAT.format(product.price * item.qty)}</div>
    <button id="remove-btn-${product.id}" type="button" class="btn btn--white" title="Remove ${product.name} from the cart">Remove</button>
  </div>
`;

const createCartGrid = () => {
  const cart = getCart();

  // loop 1: build the text of every row
  let rows = "";
  cart.forEach((item) => {
    rows += createCartRow(item, getProductById(item.id));
  });
  CART_GRID.innerHTML = CART_HEADER + rows;

  // loop 2: the rows are on the page now, so connect their + and − buttons
  cart.forEach((item) => {
    const product = getProductById(item.id);
    const subtotal = document.getElementById(`subtotal-${product.id}`);

    setupQuantity(
      document.getElementById(`minus-${product.id}`),
      document.getElementById(`plus-${product.id}`),
      document.getElementById(`qty-${product.id}`),
      product.stock,
      (newQty) => {
        setQty(product.id, newQty); // 1. save it in localStorage
        subtotal.textContent = PRICE_FORMAT.format(product.price * newQty); // 2. show the new subtotal
        createOrderSummary();
      },
    );

    const REMOVE_BTN = document.getElementById(`remove-btn-${product.id}`);
    REMOVE_BTN.addEventListener("click", () => {
      removeFromCart(product.id);
      if (getCart().length === 0) {
        window.location.replace(EMPTY_CART_PAGE);
      } else {
        createCartGrid();
        createOrderSummary();
      }
    });
  });
};

export const createOrderSummary = () => {
  let subtotal = 0;

  getCart().forEach((item) => {
    const product = getProductById(item.id);
    subtotal += product.price * item.qty;
  });

  let discount = 0;
  if (discountApplied) {
    discount = subtotal * 0.1;
  }

  let shipping = (5 / 100) * subtotal;
  if (subtotal > 8000) {
    shipping = 0;
  }
  const total = subtotal - discount + shipping;

  ORDER_SUMMARY.innerHTML = `
    <h2 class="heading-sm">Order summary</h2>
                            <dl>
                                <div class="order-summary__row">
                                    <dt class="eyebrow light-text">Subtotal</dt>
                                    <dd class="order-summary__value">${PRICE_FORMAT.format(subtotal)}</dd>
                                </div>
                                <div class="order-summary__row">
                                    <dt class="eyebrow light-text">Discount </dt>
                                    <dd class="order-summary__value">-${PRICE_FORMAT.format(discount)}</dd>
                                </div>
                                <div class="order-summary__row">
                                    <dt class="eyebrow light-text">Shipping</dt>
                                    <dd class="order-summary__value">${PRICE_FORMAT.format(shipping)}</dd>
                                </div>
                                <div class="order-summary__row order-summary__row--total">
                                    <dt class="eyebrow light-text">Total</dt>
                                    <dd class="order-summary__value">${PRICE_FORMAT.format(total)}</dd>
                                </div>
                            </dl>
                        <p>Free shipping above €8,000. Taxes included. Nothing is really charged.</p>
                
                    `;
};

//si el localStore esta vacio, se muestra el carrtio vacion
if (getCart().length === 0) {
  window.location.replace(EMPTY_CART_PAGE);
} else {
  createCartGrid();
  createOrderSummary();
}

// el boton clear cart rempleza la pagina por empty cart
const handleClearCart = () => {
  clearCart();
  window.location.replace(EMPTY_CART_PAGE);
};

CLEAR_CART.addEventListener("click", handleClearCart);

DISCOUNT_FORM.addEventListener("submit", (e) => {
  e.preventDefault(); // don't reload the page
  discountApplied = DISCOUNT_INPUT.value === DISCOUNT_CODE;
  if (discountApplied) {
    saveCart(discountApplied);
  }

  console.log("hola");
  createOrderSummary();
});
