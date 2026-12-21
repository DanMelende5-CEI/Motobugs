import { products } from "./products.js";
//import { PRICE_FORMAT, KM_FORMAT, calcMonthlyFee } from "./format.js";



const PRODUCT__IMAGE = document.getElementById("product-img");


// codigo hecho por claude para traer las imagenes y el seguimiento de los enventos. 

// 1. Which bike? Read the id from the address: product.html?id=3
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

// 2. Find that bike in the array
const product = products.find((product) => product.id === id);


  
  const productImage = document.createElement("picture");
  productImage.innerHTML = `
    <source srcset="${product.image}.avif" type="image/avif" />
    <source srcset="${product.image}.webp" type="image/webp" />
    <img class="product__img" src="${product.image}.jpg" alt="${product.name}" />
  `;
  PRODUCT__IMAGE.appendChild(productImage);

// fin del codigo