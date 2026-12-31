import { PRICE_FORMAT, KM_FORMAT, calcMonthlyFee } from "./format.js";
import { addToCart } from "./add-cart.js";

export const createProductCard = (product) => {
    const monthlyFee = calcMonthlyFee(product.price);
    const productCard = document.createElement("li");
    const article = document.createElement("article");
    const addButton = document.createElement("button");

    article.className = "product__card";
    article.innerHTML =
        `
        <div class="product__media">
            <a class="product__link" href="product.html?id=${product.id}" title="See ${product.name}">
                <picture>
                    <source srcset="${product.image}.avif" type="image/avif" media="(min-width: 12.5rem)" />
                    <source srcset="${product.image}.webp" type="image/webp" media="(min-width: 12.5rem)" />
                    <img class="product__img" src="${product.image}.jpg" alt="${product.name}" width="800" height="600" loading="lazy" />
                </picture>
            </a>
            <button type="button" class="product__fav" data-id="${product.id}" aria-label="Add to favorites" title="Add to favorites">
                <svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>
            </button>
        </div>

        <h3 class="product__title heading-xs">
        <a href="product.html?id=${product.id}" title="See ${product.name}">${product.name}</a>
        </h3>
        <div>   <span class="product__meta">${product.year} · ${KM_FORMAT.format(product.km)} · ${product.license}</span>
        </div>
      
        <span class="product__price heading-sm">${PRICE_FORMAT.format(product.price)}</span>
        <span> or ${PRICE_FORMAT.format(monthlyFee)} /month </span>
    `;

    addButton.className = "btn btn--add-cart";
    addButton.id = `${product.id}`;
    addButton.textContent = "add to cart";
    addButton.type = "button";
    addButton.title = `Add ${product.name} to the cart`;

    addButton.addEventListener("click", (e) => {
        e.preventDefault();
        addToCart(product.id);
        addButton.textContent = "Added to the cart"
        
    });

    article.appendChild(addButton);
    productCard.appendChild(article);

    return productCard;
};
