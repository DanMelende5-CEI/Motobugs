import { getProductById } from "./products.js";
import { PRICE_FORMAT } from "./format.js";
import { getCart } from "./add-cart.js";




const CHECKOUT_SUMMARY = document.getElementById("checkout-summary");




const createCheckoutProduct = (item, product) => `
                  <div class="order-summary__row">
                    <dt class="eyebrow light-text">${item.qty} x ${product.name}</dt>
                    <dd class="order-summary__value">${PRICE_FORMAT.format(product.price * item.qty)}</dd>
                  </div>
`;

const createCheckoutSummary = () => {
    const cart = getCart();
    let subtotal = 0;
    let checkoutProduct = "";



    cart.forEach((item) => {
        const product = getProductById(item.id);
        checkoutProduct += createCheckoutProduct(item, getProductById(item.id));
        subtotal += product.price * item.qty;
    });
    let shipping = subtotal * 0.05;
if (subtotal > 8000) {
  shipping = 0;
}

const total = subtotal + shipping;
    CHECKOUT_SUMMARY.innerHTML = `
                <h2 class="heading-sm">Your Order</h2>
                <dl>
                  ${checkoutProduct}
                   <div class="order-summary__row">
                                    <dt class="eyebrow light-text">Shipping</dt>
                                    <dd class="order-summary__value">${PRICE_FORMAT.format(shipping)}</dd>
                                </div>
                  <div class="order-summary__row order-summary__row--total">
                    <dt class="eyebrow light-text">Total</dt>
                    <dd class="order-summary__value">${PRICE_FORMAT.format(total)}</dd>
                  </div>
                </dl>
              <p>
                Free shipping above €8,000. Taxes included. Nothing is really
                charged.
              </p>
            
   `;

};





if (getCart().length === 0) {
  window.location.replace("empty-cart.html");
} else {
  createCheckoutSummary();
}