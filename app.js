// 1. Data och kopplingar till HTML.
let products = [];
let cart = [];
const productList = document.querySelector("#product-list");
const productCount = document.querySelector("#product-count");
const categorySelect = document.querySelector("#category-select");
const sortSelect = document.querySelector("#sort-select");
const loadStatus = document.querySelector("#load-status");
const productTemplate = document.querySelector("#product-template");
const cartItems = document.querySelector("#cart-items");
const cartTemplate = document.querySelector("#cart-template");
const cartEmpty = document.querySelector("#cart-empty");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const orderButton = document.querySelector("#order-button");
const orderFeedback = document.querySelector("#order-feedback");

const formatPrice = (price) => price.toFixed(2) + " USD";

// 2. Hämta data. Denaa här funktionen ändrar ingen HTML.
const fetchProducts = async () => {
  const response = await fetch("https://dummyjson.com/products");
  if (!response.ok) {
    throw new Error("HTTP-fel: " + response.status);
  }
  const data = await response.json();
  if (!Array.isArray(data.products)) {
    throw new Error("Produktlistan saknas.");
  }
  return data.products;
};

// 3. Filter ger en ny lista. Sorteringen ändrar inte products.
const getVisibleProducts = (category, order) => {
  const list = products.filter((product) => {
    return category === "all" || product.category === category;
  });
  if (order === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (order === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (order === "title-asc") {
    list.sort((a, b) => a.title.localeCompare(b.title, "sv"));
  } else if (order === "title-desc") {
    list.sort((a, b) => b.title.localeCompare(a.title, "sv"));
  }
  return list;
};

// 4. Fyll kategorimenyn utan dubbletter.
const renderCategories = () => {
  categorySelect.options.length = 1;
  const categories = [];
  for (const product of products) {
    if (!categories.includes(product.category)) {
      categories.push(product.category);
      categorySelect.add(new Option(product.category, product.category));
    }
  }
};

