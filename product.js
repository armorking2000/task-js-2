import { products } from "./products.js";
import {
  saveCart,
  loadCart,
  replaceCart,
  saveTab,
  loadTab,
} from "./storage.js";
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

const logo = document.createElement("p");

const logoEnd = document.createElement("span");
logoEnd.textContent = "shop";

logo.append(logoStart, logoEnd);
headerContainer.appendChild(logo);
header.appendChild(headerContainer);

//create navbar
const nav = document.createElement("nav");
nav.className = "nav-bar";

const home = document.createElement("a");
home.className = "home";
home.textContent = "HOME";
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

const buttons = product.images.map((src, index) => {
  const thumb = document.createElement("button");
  thumb.className = "thumb";

  const thumbImg = document.createElement("img");
  thumbImg.src = src;
  thumbImg.alt = product.name;
  thumb.append(thumbImg);

  thumb.classList.toggle("selected", index === 0);

  thumb.addEventListener("click", () => {
    images.src = src;
    buttons.forEach((button) => {
      button.classList.toggle("selected", button === thumb);
    });
  });

  return thumb;
});

thumbs.append(...buttons);
gallery.append(thumbs, images);

//create quantity
let quantity;
if (product.qty > 0) {
  quantity = product.qty;
} else {
  quantity = 1;
}

const action = document.createElement("section");
action.className = "action";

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
action.append(quantityBox);

minus.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    number.textContent = quantity;
  }
});

plus.addEventListener("click", () => {
  quantity++;
  number.textContent = quantity;
});

main.append(gallery, action);

//create footer (tabs)
const footer = document.createElement("footer");

const containerBox = document.createElement("section");
containerBox.id = "container-box";

const descriptBox = document.createElement("button");
descriptBox.className = "descript-box";
descriptBox.textContent = "Description";

const specificBox = document.createElement("button");
specificBox.className = "specific-box";
specificBox.textContent = "Specifications";

const review = document.createElement("button");
review.className = "review";
review.textContent = "Reviews";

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
tab.forEach((result) => {
  result.addEventListener("click", () => {
    tab.forEach((t) => {
      t.classList.toggle("selected", t === result);
    });
  });
});

containerBox.append(descriptBox, specificBox, review);
footer.append(containerBox, tabContent);
document.body.append(header, nav, main, footer);
