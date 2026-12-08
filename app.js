// BLOCK 1: Data och kopplingar till HTML.
const API_URL = "https://dummyjson.com/products";
let products = [];
let cart = [];

const productList = document.querySelector("#product-list");
const productCount = document.querySelector("#product-count");
const categorySelect = document.querySelector("#category-select");
const sortSelect = document.querySelector("#sort-select");
const loadStatus = document.querySelector("#load-status");
const retryButton = document.querySelector("#retry-button");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartTotal = document.querySelector("#cart-total");
const cartCount = document.querySelector("#cart-count");
const orderButton = document.querySelector("#order-button");
const orderFeedback = document.querySelector("#order-feedback");
const productTemplate = document.querySelector("#product-template");
const cartTemplate = document.querySelector("#cart-template");
