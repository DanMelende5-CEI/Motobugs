import { products } from "./products.js";
import { PRICE_FORMAT, KM_FORMAT, calcMonthlyFee } from "./format.js";

const PRODUCT_IMAGE = document.getElementById("product-img");
const PRODUCT_INFO = document.getElementById("product-info");
const SPECS = document.getElementById("specs");
const PRODUCT_DESCRIPTION = document.getElementById("product-description");
const MINUS_BTN = document.getElementById("minus");
const PLUS_BTN = document.getElementById("plus");
const QUANTITY = document.getElementById('qty-input');
// codigo hecho por claude para traer las imagenes y el seguimiento de los enventos.



// 1. Which bike? Read the id from the address: product.html?id=3
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

// 2. Find that bike in the array
const product = products.find((product) => product.id === id);

//crea la imagen del producto

const createProductImage = () => {
    const productImage = document.createElement("picture");
    productImage.innerHTML = `
    <source srcset="${product.image}.avif" type="image/avif" />
    <source srcset="${product.image}.webp" type="image/webp" />
    <img class="product__img" src="${product.image}.jpg" alt="${product.name}" />
  `;
    PRODUCT_IMAGE.appendChild(productImage);
};





// fin de codigo hecho por Claude


// crea el blocque de las informacion de los productos
const createProductInfo = () => {
    let monthlyFee = calcMonthlyFee(product.price);
    PRODUCT_INFO.innerHTML = `
    <span class="eyebrow red-text">-- Practice environment</span>
    <h2>${product.name}</h2>
    <span class="product__meta">${product.year} · ${KM_FORMAT.format(product.km)} · ${product.license}</span>
    <span class="product__price heading-h4">${PRICE_FORMAT.format(product.price)}</span>
    <span class="product__meta light-text">or ${PRICE_FORMAT.format(monthlyFee)} /month</span>
  `;
};


// crea los specs
const createSpecs = () => {
    SPECS.innerHTML = `
    <h4>specs</h4>
          <dl>
            <div class="specs__row">
              <dt class="eyebrow light-text">Year</dt>
              <dd class="specs__value">${product.year}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">brand</dt>
              <dd class="specs__value">${product.name}</dd>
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
              <dd class="specs__value">${product.power}</dd>
            </div>
            <div class="specs__row">
              <dt class="eyebrow light-text">condition</dt>
              <dd class="specs__value">${product.condition}</dd>
            </div>
          </dl>
    `;
}

// crea la descripcion del producto

const productDescription = () => {
    PRODUCT_DESCRIPTION.innerHTML = `
    <h4>description</h4>
            <p>
              ${product.description}
            </p>
            <p class="light-text">
              Delivered with a 12-month warranty and 14-day returns. Test
              rides available at the dealer.
            </p>
    `;

}


const setupQuantity = () => {
    PLUS_BTN.addEventListener('click', () => {
        if (Number(QUANTITY.value < product.stock)) {
            QUANTITY.value = Number(QUANTITY.value) + 1;
        }
    });
        MINUS_BTN.addEventListener('click', () => {
        if (Number(QUANTITY.value > 1)) {
            QUANTITY.value = Number(QUANTITY.value) - 1;
        }
    });

}



// hecho con claude. Maneja si no existe la moto
if (product) {
    createProductImage();
    createProductInfo();
    createSpecs();
    productDescription();
    setupQuantity();
} else {
    PRODUCT_INFO.innerHTML = `
    <h2>Bike not found</h2>
    <p>This bike doesn't exist or was sold.</p>
    <a class="btn btn--red" href="store.html">Back to the store</a>
  `;
}


// fin de seccion hecha con claude

