import { products } from "./products.js";
import { saveCart, replaceCart, saveTab, loadTab } from "./storage.js";
replaceCart(products);

// every product selected by "id"
const id = new URLSearchParams(location.search).get("id");
const product = products.find((p) => p.id === id);

// if the id is wrong, go back to the home page
if (!product) {
  location.href = "./index.html";
}

//create header
const header = document.createElement("header");

const headerContainer = document.createElement("section");
headerContainer.id = "headerContainer";

//create logo
const logoStart = document.createElement("span");
logoStart.textContent = "mini";
logoStart.className = "logo-start";

const logo = document.createElement("p");
logo.className = "logo";

const logoEnd = document.createElement("span");
logoEnd.textContent = "shop";
logoEnd.className = "logo-end";

logo.append(logoStart, logoEnd);

//create menu
const menu = document.createElement("nav");
menu.className = "menu";

const menuHome = document.createElement("a");
menuHome.className = "menu-link";
menuHome.textContent = "Home";
menuHome.href = "./index.html";

const menuProducts = document.createElement("a");
menuProducts.className = "menu-link";
menuProducts.textContent = "Products";
menuProducts.href = "./index.html";

menu.append(menuHome, menuProducts);

//create cart icon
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

headerContainer.append(logo, menu, headerCart);
header.appendChild(headerContainer);

// badge update
function updateBadge() {
  let totalCount = 0;
  for (const p of products) totalCount += p.qty;
  headerCartBadge.textContent = totalCount;
}
updateBadge();

//create navbar
const nav = document.createElement("nav");
nav.className = "nav-bar";

const home = document.createElement("a");
home.className = "home";
home.textContent = "Home";
home.href = "./index.html";

const category = document.createElement("span");
category.textContent = product.category;

const name = document.createElement("span");
name.textContent = product.name;

nav.append(home, " / ", category, " / ", name);

//create main
const main = document.createElement("main");

//gallery
const gallery = document.createElement("section");
gallery.id = "gallery";

const thumbs = document.createElement("div");
thumbs.className = "thumbs";

const images = document.createElement("img");
images.className = "images";
images.src = product.images[0];
images.alt = product.name;

let setThumb;

const buttons = product.images.map((src, index) => {
  const thumb = document.createElement("button");
  thumb.className = "thumb";

  const thumbImages = document.createElement("img");
  thumbImages.src = src;
  thumbImages.alt = product.name;
  thumb.append(thumbImages);
  if (index===0) {
    thumb.classList.add("selected")
    setThumb = thumb;
  }

  thumb.addEventListener("click", () => {
    images.src = src;
    setThumb.classList.remove("selected")
    thumb.classList.add("selected")
    setThumb = thumb
  });
  return thumb;
});

thumbs.append(...buttons);
gallery.append(thumbs, images);

//info (right side)
const info = document.createElement("section");
info.id = "info";

const categoryPill = document.createElement("span");
categoryPill.className = "category-pill";
categoryPill.textContent = product.category;

const title = document.createElement("h1");
title.className = "title";
title.textContent = product.name;

//rating
const stars = Math.round(product.rating);
const rating = document.createElement("p");
rating.className = "rating";
rating.textContent = `${"★".repeat(stars)}${"☆".repeat(5 - stars)} (${product.reviews} reviews)`;

//price
const priceRow = document.createElement("div");
priceRow.className = "price-row";

const price = document.createElement("strong");
price.className = "price";
price.textContent = `$${product.price}`;
priceRow.append(price);

if (product.oldPrice) {
  const oldPrice = document.createElement("s");
  oldPrice.className = "old-price";
  oldPrice.textContent = `$${product.oldPrice}`;

  const percent = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );
  const discount = document.createElement("span");
  discount.className = "discount";
  discount.textContent = `-${percent}%`;

  priceRow.append(oldPrice, discount);
}

const shortDescription = document.createElement("p");
shortDescription.className = "short-description";
shortDescription.textContent = product.description;

//stock
const stockRow = document.createElement("div");
stockRow.className = "stock-row";

const stock = document.createElement("span");
if (product.inStock) {
  stock.className = "in-stock";
  stock.textContent = "✔ In Stock";
} else {
  stock.className = "out-stock";
  stock.textContent = "Out of Stock";
}

const shopping = document.createElement("span");
shopping.textContent = "Free shipping on orders over $50";

stockRow.append(stock, shopping);

//create quantity
let quantity;
if (product.qty > 0) {
  quantity = product.qty;
} else {
  quantity = 1;
}

const buyRow = document.createElement("div");
buyRow.className = "buy-row";

const quantityBox = document.createElement("div");
quantityBox.className = "quantity-box";

const minus = document.createElement("button");
minus.className = "minus-btn";

const minusImg = document.createElement("img");
minusImg.src = "./assets/icons/minus.svg";
minusImg.alt = "minus";

const number = document.createElement("span");
number.textContent = quantity;

const plus = document.createElement("button");
plus.className = "plus-btn";

const plusImg = document.createElement("img");
plusImg.src = "./assets/icons/plus.svg";
plusImg.alt = "plus";

minus.append(minusImg);
plus.append(plusImg);
quantityBox.append(minus, number, plus);

minus.addEventListener("click", () => {
  if (quantity > 0) {
    quantity--;
    number.textContent = quantity;
  }
});

plus.addEventListener("click", () => {
  quantity++;
  number.textContent = quantity;
});

//add to cart button
const addButton = document.createElement("button");
addButton.className = "add-to-cart";
addButton.textContent = "Add to Cart";
if (!product.inStock) {
  addButton.disabled = true;
}

addButton.addEventListener("click", () => {
  product.qty = quantity;
  saveCart(products);
  updateBadge();
  addButton.textContent = "Added";
});

function updateButton() {
  if (product.qty > 0) {
    quantity = product.qty;
    addButton.textContent = "Added";
  } else {
    quantity = 1;
    addButton.textContent = "Add to Cart";
  }
  number.textContent = quantity;
}

buyRow.append(quantityBox, addButton);

//features (four boxes)
const features = document.createElement("div");
features.className = "features";

const featureItems = product.features.map((text) => {
  const feature = document.createElement("div");
  feature.className = "feature";
  feature.textContent = text;
  return feature;
});
features.append(...featureItems);

info.append(
  categoryPill,
  title,
  rating,
  priceRow,
  shortDescription,
  stockRow,
  buyRow,
  features,
);

main.append(gallery, info);

//create footer (tabs)
const footer = document.createElement("footer");

const tabsWrap = document.createElement("section");
tabsWrap.id = "tabs-wrap";

const containerBox = document.createElement("section");
containerBox.id = "container-box";

const descriptBox = document.createElement("button");
descriptBox.className = "tab-btn";
descriptBox.textContent = "Description";

const specificBox = document.createElement("button");
specificBox.className = "tab-btn";
specificBox.textContent = "Specifications";

const review = document.createElement("button");
review.className = "tab-btn";
review.textContent = `Reviews (${product.reviews})`;

const tabContent = document.createElement("section");
tabContent.className = "tab-content";

descriptBox.addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = product.longDescription;
  tabContent.replaceChildren(p);
});

specificBox.addEventListener("click", () => {
  const ul = document.createElement("ul");
  const items = product.specs.map(([label, value]) => {
    const li = document.createElement("li");
    li.textContent = `${label}: ${value}`;
    return li;
  });
  ul.append(...items);
  tabContent.replaceChildren(ul);
});

review.addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = `${product.reviews} reviews, rating ${product.rating}`;
  tabContent.replaceChildren(p);
});

const tab = [descriptBox, specificBox, review];
tab.forEach((result, index) => {
  result.addEventListener("click", () => {
    saveTab(index);
    tab.forEach((t) => {
      t.classList.toggle("selected", t === result);
    });
  });
});

containerBox.append(descriptBox, specificBox, review);
tabsWrap.append(containerBox, tabContent);

//what's in the box(aside)
const boxCard = document.createElement("aside");
boxCard.className = "box-card";

const boxTitle = document.createElement("h3");
boxTitle.textContent = "What's in the Box?";

const boxList = document.createElement("ul");
const boxItems = product.box.map((text) => {
  const li = document.createElement("li");
  li.textContent = text;
  return li;
});
boxList.append(...boxItems);

boxCard.append(boxTitle, boxList);

footer.append(tabsWrap, boxCard);

document.body.append(header, nav, main, footer);
tab[loadTab()].click();
window.addEventListener("pageshow", () => {
  replaceCart(products);
  updateBadge();
  updateButton()
});
