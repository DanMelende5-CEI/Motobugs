import { products, getProductById } from "./products.js";
import { PRICE_FORMAT, KM_FORMAT, calcMonthlyFee } from "./format.js";
import { createProductCard } from "./cards.js";
import { addToCart } from "./add-cart.js";
import { setupQuantity } from "./quantity.js";

//Variables

const PRODUCT_IMAGE = document.getElementById("product-img");
const PRODUCT_INFO = document.getElementById("product-info");
const SPECS = document.getElementById("specs");
const PRODUCT_DESCRIPTION = document.getElementById("product-description");
const MINUS_BTN = document.getElementById("minus");
const PLUS_BTN = document.getElementById("plus");
const QUANTITY = document.getElementById("qty-input");
const DOWN_PAYMENT = document.getElementById("down-payment");
const INSTALLMENTS = document.getElementById("installments");
const MONTHLY_FEE = document.getElementById("monthly-fee");
const TOTAL_PAY = document.getElementById("total-pay");
const RELATED_GRID = document.getElementById("related-grid");
const BREADCRUMB_CURRENT = document.getElementById("breadcrumb-current");
const FINANCING = document.getElementById("financing");
const PRODUCT_ACTIONS = document.getElementById("product-actions");
const PRODUCT_ADD_BTN = document.getElementById("product-add-btn");
const PRODUCT_ADD_FAV = document.getElementById("product-add-fav");

const INTEREST_RATE = 0.1; // 10%

// codigo hecho por claude para traer las imagenes y el seguimiento de los enventos.

// 1. Which bike? Read the id from the address: product.html?id=3
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

// 2. Find that bike in the array  esta funcion se va a exportar a distintos modulos para manejar el carrito

const product = getProductById(id);

//crea la imagen del producto

const createProductImage = () => {
  const productImage = document.createElement("picture");
  productImage.innerHTML = `
    <source srcset="${product.image}.avif" type="image/avif" />
    <source srcset="${product.image}.webp" type="image/webp" />
    <img class="product__img" src="${product.image}.jpg" alt="${product.name}" width="800" height="600" />
  `;
  PRODUCT_IMAGE.appendChild(productImage);
};

// fin de codigo hecho por Claude

// crea el blocque de las informacion de los productos
const createProductInfo = () => {
  let monthlyFee = calcMonthlyFee(product.price);
  PRODUCT_INFO.innerHTML = `
    <span class="eyebrow red-text">-- Practice environment</span>
    <h1 class="heading-lg">${product.name}</h1>
    <span class="product__meta">${product.year} · ${KM_FORMAT.format(product.km)} · ${product.license}</span>
    <span class="product__price heading-sm">${PRICE_FORMAT.format(product.price)}</span>
    <span class="product__meta eyebrow light-text">or ${PRICE_FORMAT.format(monthlyFee)} /month (12 months, 0% interest)</span>
    <span class="">in stock: ${product.stock}</span>
    `;

  BREADCRUMB_CURRENT.textContent = product.name;
};

// crea los specs
const createSpecs = () => {
  SPECS.innerHTML = `
    <h2 class="heading-sm">specs</h2>
          <dl>
            <div class="specs__row">
              <dt class="eyebrow light-text">Year</dt>
              <dd class="specs__value">${product.year}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">brand</dt>
              <dd class="specs__value">${product.brand}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">type</dt>
              <dd class="specs__value">${product.type}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">Fuel</dt>
              <dd class="specs__value">${product.fuel}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">km</dt>
              <dd class="specs__value">${KM_FORMAT.format(product.km)}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">Engine cc</dt>
              <dd class="specs__value">${product.engineCc}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">condition</dt>
              <dd class="specs__value">${product.condition}</dd>
            </div>
          </dl>
    `;
};

// crea la descripcion del producto

const productDescription = () => {
  PRODUCT_DESCRIPTION.innerHTML = `
    <h2 class="heading-sm">description</h2>
            <p>
              ${product.description}
            </p>
            <p class="light-text">
              Delivered with a 12-month warranty and 14-day returns. Test
              rides available at the dealer.
            </p>
    `;
};

// Funcion que maneja el incrementar productos

const productAddCartBtn = () => {
  PRODUCT_ADD_BTN.addEventListener("click", (e) => {
    e.preventDefault();
    addToCart(product.id, Number(QUANTITY.value));
    PRODUCT_ADD_BTN.textContent = "Added to the cart";
    console.log(PRODUCT_ADD_BTN);
  });
};

//funcion que maneja el financiamiento

// Formulas hechas con Claude
const calcFinanceSimulator = () => {
  let downPayment = Number(DOWN_PAYMENT.value);
  const installments = Number(INSTALLMENTS.value);

  if (downPayment > product.price) {
    downPayment = product.price; // use the price in the maths
    DOWN_PAYMENT.value = product.price; // and show it in the field
  }

  const financed = product.price - downPayment; // money borrowed
  let rate = 0; // 12 months: no interest
  if (installments > 12) {
    rate = INTEREST_RATE; // 24, 36, 48 months: 10%
  }

  const withInterest = financed * (1 + rate); // borrowed + 10%
  const monthly = withInterest / installments;
  const total = withInterest;

  MONTHLY_FEE.textContent = PRICE_FORMAT.format(monthly);
  TOTAL_PAY.textContent = PRICE_FORMAT.format(total);
};

// hecho con claude. Maneja si no existe la moto y productos relacionados

const createRelated = () => {
  const related = products
    .filter(
      (bike) =>
        bike.id !== product.id &&
        (bike.brand === product.brand || bike.type === product.type),
    )
    .slice(0, 4);

  related.forEach((bike) => {
    RELATED_GRID.appendChild(createProductCard(bike));
  });
};

// Funcion que maneja si el id de la moto no existe.
if (product) {
  createProductImage();
  createProductInfo();
  createSpecs();
  productDescription();
  setupQuantity(MINUS_BTN, PLUS_BTN, QUANTITY, product.stock);
  DOWN_PAYMENT.addEventListener("input", calcFinanceSimulator);
  INSTALLMENTS.addEventListener("change", calcFinanceSimulator);
  calcFinanceSimulator();
  createRelated();
  productAddCartBtn();
} else {
  PRODUCT_INFO.innerHTML = `
    <h1 class="heading-lg">Bike not found</h1>
    <p>This bike doesn't exist or was sold.</p>
    <a class="btn btn--red" href="store.html" title="Back to the store">Back to the store</a>
  `;
  FINANCING.classList.remove("financing");
  FINANCING.classList.add("hidden");
  PRODUCT_ACTIONS.classList.remove("product__actions");
  PRODUCT_ACTIONS.classList.add("hidden");
}

// fin de seccion hecha con claude

// Produce una alerta para indicar que hay un bug.
PRODUCT_ADD_FAV.addEventListener("click",  () =>{
alert("OMG a BUG! get the insecticide!")

}
)