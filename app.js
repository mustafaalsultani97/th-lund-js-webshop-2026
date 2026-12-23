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

// 2. Hämta data. Den här funktionen ändrar ingen HTML.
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

// 5. map omvandlar varje produkt till ett produktkort.
const renderProducts = () => {
  const list = getVisibleProducts(categorySelect.value, sortSelect.value);
  const cards = list.map((product) => {
    const card = productTemplate.content.cloneNode(true);
    const image = card.querySelector(".product-image");
    image.src = product.thumbnail;
    image.alt = product.title;
    card.querySelector(".product-title").textContent = product.title;
    card.querySelector(".product-category").textContent = product.category;
    card.querySelector(".product-price").textContent = formatPrice(
      product.price,
    );
    card.querySelector(".add-button").addEventListener("click", () => {
      changeQuantity(product, 1);
    });
    return card;
  });
  productList.replaceChildren(...cards);
  productCount.textContent = list.length + " produkter";
};

// 6. Samma funktion för lägg till (+1) och minus (-1).
const changeQuantity = (product, amount) => {
  const item = cart.find((item) => item.product.id === product.id);
  if (item) {
    item.quantity = item.quantity + amount;
  } else if (amount > 0) {
    cart.push({ product: product, quantity: amount });
  }
  cart = cart.filter((item) => item.quantity > 0);
  renderCart();
  orderFeedback.textContent = "Varukorgen är uppdaterad.";
};

const removeFromCart = (productId) => {
  cart = cart.filter((item) => item.product.id !== productId);
  renderCart();
  orderFeedback.textContent = "Varan har tagits bort.";
};

// 7. Räkna antal och summa utan att ändra HTML.
const getCartSummary = () => {
  let totalInCents = 0;
  let count = 0;
  for (const item of cart) {
    totalInCents =
      totalInCents + Math.round(item.product.price * 100) * item.quantity;
    count = count + item.quantity;
  }
  return { total: totalInCents / 100, count: count };
};

// 8. Visa varukorgen. map skapar en HTML-rad per vara.
const renderCart = () => {
  const rows = cart.map((item) => {
    const product = item.product;
    const row = cartTemplate.content.cloneNode(true);
    const image = row.querySelector(".cart-image");
    image.src = product.thumbnail;
    image.alt = product.title;
    row.querySelector(".cart-item-title").textContent = product.title;
    row.querySelector(".cart-item-price").textContent =
      formatPrice(product.price) + " / st";
    row.querySelector(".quantity").textContent = item.quantity;
    row.querySelector(".plus-button").addEventListener("click", () => {
      changeQuantity(product, 1);
    });
    row.querySelector(".minus-button").addEventListener("click", () => {
      changeQuantity(product, -1);
    });
    row.querySelector(".remove-button").addEventListener("click", () => {
      removeFromCart(product.id);
    });
    return row;
  });
  const summary = getCartSummary();
  cartItems.replaceChildren(...rows);
  cartEmpty.hidden = cart.length > 0;
  cartCount.textContent = summary.count;
  cartTotal.textContent = formatPrice(summary.total);
};

// 9. Bekräfta ett köp. Ingen betalning görs.
const placeOrder = () => {
  if (cart.length === 0) {
    orderFeedback.textContent =
      "Varukorgen är tom. Lägg till en produkt först.";
    return;
  }
  const summary = getCartSummary();
  cart = [];
  renderCart();
  orderFeedback.textContent =
    "köp bekräftat: " +
    formatPrice(summary.total) +
    ". Varukorgen är tömd. Ingen betalning har gjorts.";
};

// 10. Styr laddning, lyckat resultat och felmeddelande.

// NYTT: Hitta knappen som redan finns i HTML.
const retryButton = document.querySelector("#retry-button");

const loadProducts = async () => {
  // NYTT: Dölj knappen medan vi försöker hämta.
  retryButton.hidden = true;

  loadStatus.textContent = "Hämtar produkter…";
  loadStatus.className = "status";

  categorySelect.disabled = true;
  sortSelect.disabled = true;

  try {
    products = await fetchProducts();

    renderCategories();
    sortSelect.value = "default";
    renderProducts();

    loadStatus.textContent = "";

    if (products.length === 0) {
      loadStatus.textContent = "Det finns inga produkter att visa.";
    }
  } catch (error) {
    products = [];

    renderCategories();
    renderProducts();

    loadStatus.className = "status error";
    loadStatus.textContent =
      "Kunde inte hämta produkter. Kontrollera internet och tryck på Försök igen.";

    // NYTT: Visa knappen när hämtningen misslyckas.
    retryButton.hidden = false;

    console.error(error);
  } finally {
    categorySelect.disabled = products.length === 0;
    sortSelect.disabled = products.length === 0;
  }
};

// NYTT: Försök hämta produkterna igen när kunden klickar.
retryButton.addEventListener("click", loadProducts);

// 11. Koppla händelser och starta när alla funktioner finns.
categorySelect.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);
orderButton.addEventListener("click", placeOrder);
renderCart();
loadProducts();
