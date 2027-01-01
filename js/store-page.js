import { products } from "./products.js";
import { createProductCard } from "./cards.js";

const PRODUCT_GALLERY = document.getElementById("products-grid");
const TYPE_FILTER = document.getElementById("type-filter");
const BRANDS_FILTER = document.getElementById("brands-filter");
const SORT_FILTER = document.getElementById("sort-filter");
const BIKES_FOUND = document.getElementById("bikes-found");
const MAX_PRICE = document.getElementById("max-price");
const CLEAR_FILTERS_BTN = document.getElementById("clear-filters-btn");
const SEARCH_INPUT = document.getElementById("search-input");
const POPUP_SEARCH_INPUT = document.getElementById("popup-search-input");

//codigo hecho con claude y adaptado por mi,
const params = new URLSearchParams(window.location.search);
let searchText = params.get("search");
if (!searchText) {
  searchText = ""; // no search in the address
}

const showProducts = (products) => {
  PRODUCT_GALLERY.innerHTML = ""; // 1. empty the grid first
  products.forEach((product) => {
    // 2. draw only the bikes in this list
    PRODUCT_GALLERY.appendChild(createProductCard(product));
  });

  BIKES_FOUND.textContent = `${products.length} bikes found`;
  if (products.length === 1) {
    BIKES_FOUND.textContent = `${products.length} bike found`;
  }
};

const applyFilters = () => {
  let result = products; // start with all the bikes

  if (TYPE_FILTER.value !== "all") {
    result = result.filter((product) => product.type === TYPE_FILTER.value);
  }
  if (BRANDS_FILTER.value !== "all") {
    result = result.filter((product) => product.brand === BRANDS_FILTER.value);
  }
  if (MAX_PRICE.value !== "") {
    result = result.filter(
      (product) => product.price <= Number(MAX_PRICE.value),
    );
  }
  if (SORT_FILTER.value === "price-asc") {
    result = [...result].sort((a, b) => a.price - b.price);
  }
  if (SORT_FILTER.value === "price-desc") {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  if (SORT_FILTER.value === "year-desc") {
    result = [...result].sort((a, b) => b.year - a.year);
  }
  if (SORT_FILTER.value === "km-asc") {
    result = [...result].sort((a, b) => a.km - b.km); // lowest km first
  }
  if (searchText !== "") {
    const text = searchText.trim().toLowerCase();
    result = result.filter(
      (product) =>
        product.name.toLowerCase().includes(text) ||
        product.brand.toLowerCase().includes(text),
    );
  }

  showProducts(result);
};

SEARCH_INPUT.value = searchText;
POPUP_SEARCH_INPUT.value = searchText;

// Aqui se llaman las funciones
applyFilters(); // runs every filter, including the search

TYPE_FILTER.addEventListener("change", applyFilters);
BRANDS_FILTER.addEventListener("change", applyFilters);
SORT_FILTER.addEventListener("change", applyFilters);
MAX_PRICE.addEventListener("input", applyFilters);
const clearFilters = () => {
  MAX_PRICE.value = "";
  BRANDS_FILTER.value = "all";
  TYPE_FILTER.value = "all";
  SORT_FILTER.value = "default";
  searchText = "";
  SEARCH_INPUT.value = "";
  POPUP_SEARCH_INPUT.value = "";
  applyFilters();
};

CLEAR_FILTERS_BTN.addEventListener("click", clearFilters);
