import { products } from "./products.js";
import { PRICE_FORMAT, KM_FORMAT, calcMonthlyFee } from "./format.js";


const PRODUCT_GALLERY = document.getElementById("products-grid");

products.forEach((product, i) => {

    let monthlyFee = calcMonthlyFee(product.price);
    let productCard = document.createElement("li");

    productCard.innerHTML = `
    
            <article class="product__card">
                <div class="product__media">
                    <a class="product__link" href="product.html?id=${product.id}">
                        <picture>
                            <source srcset="${product.image}.avif" type="image/avif" media="(min-width: 12.5rem)" />
                            <source srcset="${product.image}.webp" type="image/webp" media="(min-width: 12.5rem)" />
                            <img class="product__img" src="${product.image}.jpg" alt="${product.name}" />
                        </picture>
                    </a>
                    <button class="product__fav" data-id="${i}" aria-label="Add to favorites">
                        <i class="ri-heart-line"></i>
                    </button>
                </div>

                <h5 class="product__title"><a href="product.html?id=${product.id}">${product.name}</a></h5>

                <span class="product__meta">${product.year} · ${KM_FORMAT.format(product.km)} · ${product.license}</span>

                <span class="product__price heading-h4">${PRICE_FORMAT.format(product.price)}</span>
                <span> or ${PRICE_FORMAT.format(monthlyFee)} /month </span>

                <button class="btn btn--add-cart" data-id="${product.id}">
                    add to cart
                </button>
            </article>
            `;

    PRODUCT_GALLERY.appendChild(productCard);
});




