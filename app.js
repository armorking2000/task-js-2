import { products } from "./products.js";

// create header
const header = document.createElement("header");

const logoStart = document.createElement("span");
logoStart.className = "logo-start";
logoStart.textContent = "mini";

const logo = document.createElement("p");
logo.className = "logo";

const logoEnd = document.createElement("span");
logoEnd.textContent = "shop";
logo.append(logoStart, logoEnd);

const headerContainer = document.createElement("section");
headerContainer.id = "header-container";

const headerCart = document.createElement("a");
headerCart.className = "header-cart";
headerCart.href = "./cart.html";

const headerCartIcon = document.createElement("img");
headerCartIcon.className = "header-cart-icon";
headerCartIcon.src = "./assets/icons/shopping-cart-01-svgrepo-com.svg";
headerCartIcon.alt = "cart";


const headerCartBadge = document.createElement("span");
headerCartBadge.className = "cart-badge";
headerCartBadge.textContent = "0";
headerCart.append(headerCartIcon, headerCartBadge);
headerContainer.append(headerCart);

header.append(logo, headerContainer);

// create main
const main = document.createElement("main");
main.id = "main";

const mainLabel = document.createElement("p");
mainLabel.className = "main-label";
mainLabel.textContent = "CURATED FOR YOU";

const mainTitle = document.createElement("h1");
mainTitle.textContent = "shop the collection";

const productCount = document.createElement("span");
productCount.id = "product-count";
productCount.textContent = `${products.length} products`;

const productsSection = document.createElement("section");
productsSection.id = "products";

main.append(mainLabel, mainTitle, productCount, productsSection);
document.body.append(header, main);

// create image
function createImageWrap(product) {
  const imageWrap = document.createElement("div");
  imageWrap.className = "image-wrap";
  const image = document.createElement("img");
  image.className = "image";
  image.src = product.image;
  image.alt = product.name;
  imageWrap.appendChild(image);

  if (product.badge !== "") {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = product.badge;
    imageWrap.appendChild(badge);
  }
  return imageWrap;
}

function saveCart(products) {
  const card = products
    .map(({ id, qty }) => ({ qty, id }))
    .filter((p) => p.qty);

  if (card.length === 0) {
    localStorage.removeItem("KEY");
  } else {
    localStorage.setItem("KEY", JSON.stringify(card));
  }
}

function loadCart() {
  try {
    const saved = localStorage.getItem("KEY");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function replaceCart(products) {
  products.forEach((p) => {
    p.qty = 0;
  });
  loadCart().forEach(({ id, qty }) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      product.qty = qty;
    }
  });
}


function updateCart() {
  saveCart(products)
  headerCartBadge.textContent = loadCart().length;
}
// card info
function creatCardInfo(product) {
  const info = document.createElement("div");
  info.className = "info";

  const category = document.createElement("p");
  category.textContent = product.category;

  const name = document.createElement("strong");
  name.textContent = product.name;

  const description = document.createElement("small");
  description.textContent = product.description;

  info.append(category, name, description);
  return info;
}

//create
function createdCardFooter(product) {
  const cartCounter = document.createElement("section");
  cartCounter.className = "footer";

  const price = document.createElement("p");
  price.textContent = `$${product.price}`;

  const addButton = document.createElement("button");
  addButton.className = "add-button";
  addButton.textContent = "add to cart";

  const counter = document.createElement("div");
  counter.className = "counter";
  counter.hidden = true;

  const minusButton = document.createElement("button");
  minusButton.className = "minus-button";
  const minus = document.createElement("img");
  minus.src = "./assets/icons/minus.svg";
  minus.alt = "minus";
  minusButton.appendChild(minus);

  const counterValue = document.createElement("span");
  counterValue.textContent = "0";

  const plusButton = document.createElement("button");
  plusButton.className = "plus-button";
  const plus = document.createElement("img");
  plus.src = "./assets/icons/plus.svg";
  plus.alt = "plus";
  plusButton.appendChild(plus);

  counter.append(minusButton, counterValue, plusButton);
  cartCounter.append(price, addButton, counter);
  return {
    cartCounter,
    addButton,
    counter,
    minusButton,
    minus,
    counterValue,
    plusButton,
    plus,
  };
}

for (const product of products) {
  const card = document.createElement("section");
  card.className = "card";

  const link = document.createElement("a");
  link.className = "link-tag";
  link.href = `product.html?id=${product.id}`;

  const imageWrap = createImageWrap(product);
  const info = creatCardInfo(product);

  const {
    cartCounter,
    addButton,
    counter,
    minusButton,
    minus,
    counterValue,
    plusButton,
    plus,
  } = createdCardFooter(product);

  link.append(imageWrap, info);
  card.append(link, cartCounter);
  productsSection.appendChild(card);

  // render
  function render() {
    const qty = product.qty;
    addButton.toggleAttribute("hidden", qty > 0);
    counter.toggleAttribute("hidden", qty === 0);
    counterValue.textContent = qty;
  }
  product.render = render;

  //add to cart
  addButton.addEventListener("click", () => {
    product.qty = 1;
    render();
    updateCart();
  });

  //minus button
  minusButton.addEventListener("click", () => {
    product.qty--
    render();
    updateCart()
  });

  //plus button
  plusButton.addEventListener("click", () => {
    product.qty++
    render();
    updateCart()
  });
}
window.addEventListener("pageshow", () => {
  replaceCart(products);
  for(const p of products) p.render()
    updateCart()
});
