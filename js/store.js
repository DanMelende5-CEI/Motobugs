import { products } from "./product.js";

const PRODUCT__GALLERY = document.getElementById("products-grid");

products.forEach((product) => {
  let productCard = document.createElement("li");

  productCard.innerHTML = `
    
<article class="product__card">
     <div class="product__media">
                                <a class="product__link" href="product.html?id=1">
                                    <picture>
                                        <source srcset="${product.image}                        media/2025-Yamaha-MT07AS-EU-Ice_Storm-Studio-002-03.avif
                        " type="image/avif" media="(min-width: 12.5rem)" />
                                        <source srcset="
                        media/2025-Yamaha-MT07AS-EU-Ice_Storm-Studio-002-03.webp
                        " type="image/webp" media="(min-width: 12.5rem)" />
                                        <img class="product__img"
                                            src="media/2025-Yamaha-MT07AS-EU-Ice_Storm-Studio-002-03.jpg"
                                            alt="Yamaha MT-07" />
                                    </picture>
                                </a>
                                <button class="product__fav" data-id="1" aria-label="Add to favorites">
                                    <i class="ri-heart-line"></i>
                                </button>
                            </div>

                            <h5 class="product__title"><a href="#">Yamaha MT-07</a></h5>

                            <span class="product__meta">2021 · 18,500 km · A2</span>

                            <span class="product__price heading-h4">€6,490</span>
                            <span> or €119/month </span>

                            <button class="btn btn--add-cart" data-id="1">
                                add to cart
                            </button>
                             </article>
    `;

  PRODUCT__GALLERY.appendChild(productCard);
});
