import { products } from "./product.js";

const PRODUCT__GALLERY = document.getElementById("products-grid");

products.forEach((product) => {
    let productCard = document.createElement("li");

    productCard.innerHTML = `
    
            <article class="product__card">
                <div class="product__media">
                    <a class="product__link" href="product.html?id=${product.id}">
                        <picture>
                            <source srcset="${product.image}
                                    " type="image/avif" media="(min-width: 12.5rem)" />
                            <source srcset="${product.image}.webp
                                    " type="image/webp" media="(min-width: 12.5rem)" />
                            <img class="product__img" src="${product.image}" alt="${product.name}" />
                        </picture>
                    </a>
                    <button class="product__fav" data-id="${product.id}" aria-label="Add to favorites">
                        <i class="ri-heart-line"></i>
                    </button>
                </div>

                <h5 class="product__title"><a href="#">"${product.name}"</a></h5>

                <span class="product__meta">${product.year} · ${product.km} km · ${product.license}</span>

                <span class="product__price heading-h4">€${product.price}</span>
                <span> or €119/month </span>

                <button class="btn btn--add-cart" data-id="${product.id}">
                    add to cart
                </button>
            </article>
                `;

    PRODUCT__GALLERY.appendChild(productCard);
});
