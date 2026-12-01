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

//create header
const header = document.createElement("header");

const headerContainer = document.createElement("div");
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

const action = document.createElement("div");
action.className = "action";

let quantity;
if (product.qty > 0) {
  quantity = product.qty;
  saveCart(product)
} else {
  quantity = 1;
}

const quantityBox = document.createElement("div");
quantityBox.className = "quantity-box";

const minus = document.createElement("button");
minus.className = "minus-btn";

const minusImg = document.createElement("img");
minusImg.src = "./assets/icons/minus.svg";

const number = document.createElement("span");

const plus = document.createElement("button");
plus.className = "plus-btn";

const plusImg = document.createElement("img");
plusImg.src = "assets/icons/plus.svg";

minus.addEventListener("click", () => {
  if (quantity > 0) {
    number.textContent = quantity;
    quantity--;
  }
});

plus.addEventListener("click", () => {
  number.textContent = quantity;
  quantity++;
});



document.body.append(header, nav, gallery);
