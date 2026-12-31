import { products } from "./products.js";
import { createProductCard } from "./cards.js";
import {updateCartBadge} from "./add-cart.js"

/******************* FONTS ****************************/
// Google Fonts starts as media="print" so it doesn't block the first paint.
// This file loads with defer, after the page is drawn: now we turn the fonts on.
const GOOGLE_FONTS = document.getElementById("google-fonts");
if (GOOGLE_FONTS) {
  GOOGLE_FONTS.media = "all";
}

/******************* POP UPs ****************************/

/* popup menu */
const  TRIGGER_MENU = document.getElementById('trigger-menu');
const POP_MENU = document.getElementById('popup-menu');
const CLOSE_POP = document.getElementById('close-menu');
const POPUP_SEARCH_BIKES = document.getElementById("popup-search-bikes");
const POPUP_MENU_BIKES = document.getElementById("popup-menu-bikes");


// handlers: named functions, so each listener says what it does
const openMenu = () => {
  POP_MENU.classList.add('active');
};

const closeMenu = () => {
  POP_MENU.classList.remove('active');
};

TRIGGER_MENU.addEventListener('click', openMenu);
CLOSE_POP.addEventListener('click', closeMenu);



/* Search box */
const  TRIGGER_SEARCH = document.getElementById('trigger-search');
const POP_SEARCH = document.getElementById('popup-search');
const CLOSE_SEARCH = document.getElementById('close-search');



const openSearch = () => {
  POP_SEARCH.classList.add('active');
};

const closeSearch = () => {
  POP_SEARCH.classList.remove('active');
};

if (TRIGGER_SEARCH) {
  TRIGGER_SEARCH.addEventListener('click', openSearch);
  CLOSE_SEARCH.addEventListener('click', closeSearch);
}

// Seccion hecha con claude para manejar los cards en el popup y el cart badge

const getRandomBikes = (amount) => {
  const mixed = [...products].sort(() => Math.random() - 0.5);
  return mixed.slice(0, amount);
};

const showRandomBikes = (list) => {
  if (!list) return; // this page has no bike list (the home page), so do nothing
  getRandomBikes(2).forEach((bike) => {
    list.appendChild(createProductCard(bike));
  });
};

showRandomBikes(POPUP_SEARCH_BIKES);
showRandomBikes(POPUP_MENU_BIKES);

updateCartBadge();

/**/