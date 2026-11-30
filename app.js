import { products } from "./products.js";
import { saveCart , loadCart , saveTab , loadTab } from "./storage.js";

const products = [
  {
    id: "M958vbecereAYmt5",
    badge: "POPULAR",
    category: "AUDIO",
    name: "Wireless Headphones",
    description: "Rich sound, all-day comfort.",
    price: 50,
    image: "./assets/headphone.jpg",
    qty: 0,
  },
  {
    id: "L76S1JHIezpZ7N06",
    badge: "NEW",
    category: "FOOTWEAR",
    name: "Everyday Sneakers",
    description: "Fresh steps, effortless style.",
    price: 80,
    image: "./assets/sneakers.jpg",
    qty: 0,
  },
  {
    id: "ondMUj83xDoJNdwF",
    badge: "",
    category: "ACCESSORIES",
    name: "Classic Wristwatch",
    description: "Timeless looks for every day.",
    price: 120,
    image: "./assets/classic.jpg",
    qty: 0,
  },
  {
    id: "GQCtGKt2FAqPsXcq",
    badge: "",
    category: "LIFESTYLE",
    name: "Urban Backpack",
    description: "Made for wherever you go.",
    price: 35,
    image: "./assets/backpack.jpg",
    qty: 0,
  },
];

// ساخت header
const header = document.createElement("header");

const logoStart = document.createElement("span");
logoStart.className = "logo-start";
logoStart.textContent = "mini";

const logo = document.createElement("p");
logo.className = "logo";

const logoEnd = document.createElement("span");
logoEnd.textContent = "shop";
logo.append(logoStart, logoEnd);

const headerCart = document.createElement("div");
headerCart.className = "header-cart";

const headerCartText = document.createElement("p");
headerCartText.className = "header-cart-text";
headerCartText.textContent = "My Cart";

const headerCartBadge = document.createElement("span");
headerCartBadge.className = "cart-badge";
headerCartBadge.textContent = "0";
headerCart.append(headerCartText, headerCartBadge);

header.append(logo, headerCart);

// ساخت main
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

// ساخت cart
const cartSection = document.createElement("section");
cartSection.id = "cart";

const cartLabel = document.createElement("p");
cartLabel.className = "cart-label";
cartLabel.textContent = "YOUR PICKS";

const cartTop = document.createElement("div");
cartTop.className = "cart-top";

const cartTitle = document.createElement("h2");
cartTitle.textContent = "Shopping Cart ";
const cartTitleCount = document.createElement("span");
cartTitleCount.textContent = "(0)";
cartTitle.appendChild(cartTitleCount);

const clearButton = document.createElement("button");
clearButton.className = "clear-btn";
clearButton.textContent = "clear all";

cartTop.append(clearButton, cartTitle);

const emptyMessage = document.createElement("div");
emptyMessage.className = "empty-message";

const emptyIcon = document.createElement("img");
emptyIcon.src = "./assets/icons/shopping-cart-01-svgrepo-com.svg";
emptyIcon.alt = "shopping cart";
emptyMessage.appendChild(emptyIcon);

const cartList = document.createElement("div");
cartList.className = "cart-list";

const subtotalRow = document.createElement("div");
subtotalRow.className = "subtotal-row";
subtotalRow.hidden = true

const subtotalLabel = document.createElement("span");
subtotalLabel.textContent = "subtotal";
const subtotalValue = document.createElement("strong");
subtotalValue.textContent = "$0";
subtotalRow.append(subtotalLabel, subtotalValue);

cartSection.append(cartLabel, cartTop, emptyMessage, cartList, subtotalRow);

main.append(mainLabel, mainTitle, productCount, productsSection, cartSection);
document.body.append(header, main);

// counter and price
function updateCart() {
  let totalCount = 0;
  let totalPrice = 0;
  for (const p of products) {
    totalCount += p.qty;
    totalPrice += p.qty * p.price;
  }
  headerCartBadge.textContent = totalCount;
  cartTitleCount.textContent = `(${totalCount})`;
  subtotalValue.textContent = `$${totalPrice}`;
  emptyMessage.hidden = totalCount > 0;
}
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
  const footer = document.createElement("div");
  footer.className = "footer";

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
  footer.append(price, addButton, counter);
  return {
    footer,
    addButton,
    counter,
    minusButton,
    minus,
    counterValue,
    plusButton,
    plus,
  };
}
// shopping card
function createdCardItem(product) {
  const cartItem = document.createElement("div");
  cartItem.className = "cart-item";
  cartItem.hidden = true;

  const cartItemName = document.createElement("span");
  cartItemName.textContent = product.name;

  const cartItemQty = document.createElement("span");
  const cartItemPrice = document.createElement("span");

  const removeButton = document.createElement("button");
  removeButton.className = "remove-btn";
  removeButton.textContent = "remove";
  cartItem.append(cartItemName, cartItemPrice, removeButton);
return { cartItem, cartItemPrice, removeButton };
}

for (const product of products) {
  const card = document.createElement("section");
  card.className = "card";
  const imageWrap = createImageWrap(product);
  const info = creatCardInfo(product);
  const {
    footer,
    addButton,
    counter,
    minusButton,
    minus,
    counterValue,
    plusButton,
    plus,
  } = createdCardFooter(product);
  const { cartItem, cartItemPrice, removeButton } = createdCardItem(product);

  card.append(imageWrap, info, footer);
  productsSection.appendChild(card);
  cartList.appendChild(cartItem);

  // render
  function render() {
    const qty = product.qty;
    const price = product.price;
    addButton.hidden = qty > 0;
    counter.hidden = qty === 0;
    counterValue.textContent = qty;
    cartItemPrice.textContent = `$${qty * price}`;
    cartItem.hidden = qty === 0;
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
    product.qty--;
    render();
    updateCart();
  });

  //plus button
  plusButton.addEventListener("click", () => {
    product.qty++;
    render();
    updateCart();
  });

  //remove button
  removeButton.addEventListener("click", () => {
    product.qty = 0;
    render();
    updateCart();
  });
}

//clear all button
clearButton.addEventListener("click", () => {
  for (const p of products) {
    p.qty = 0;
    p.render();
  }
  updateCart();
});
