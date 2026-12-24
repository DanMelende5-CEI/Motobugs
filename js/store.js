import { products } from "./products.js";
import { createCard } from "./cards.js";


const PRODUCT_GALLERY = document.getElementById("products-grid");

products.forEach((product) => {
  PRODUCT_GALLERY.appendChild(createProductCard(product));
});




