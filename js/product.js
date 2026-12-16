import { products } from "./products.js";
const iconLogo = document.querySelector(".iconLogo");
const counter = document.querySelector(".counter");
const gallery = document.querySelector("#gallery");
const mainContainer1 = document.querySelector(".mainContainer1");
const mainContainer2 = document.querySelector(".mainContainer2");
const mainText = document.querySelector(".mainText");
const mainContent = document.querySelector(".mainContent");
const inStock = document.querySelector(".inStock");
const freeShoppingOrider = document.querySelector(".freeShoppingOrider");
const counterContainer = document.querySelector(".counterContainer");
const minusButton = document.querySelector(".minusButton");
let number = document.querySelector(".number");
const plusButton = document.querySelector(".plusButton");
const tabContainer = document.querySelector("#tabContainer");
const descriptBox = document.querySelector(".descriptBox");
const specificBox = document.querySelector(".specificBox");
const reviewsBox = document.querySelector(".reviewsBox");
const addBtn = document.querySelector(".addBtn");
const box = document.querySelector(".box");
function saveCard() {
  const card = products
    .map(({ id, qty }) => ({ id, qty }))
    .filter((p) => p.qty);
  if (card.length === 0) {
    localStorage.removeItem("key");
  } else {
    localStorage.setItem("key", JSON.stringify(card));
  }
}
function loadCard() {
  try {
    const saved = localStorage.getItem("key");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}
function replaceCard() {
  products.forEach((p) => {
    p.qty = 0;
  });
  loadCard().forEach(({ id, qty }) => {
    const found = products.find((p) => p.id === id);
    if (found) {
      found.qty = qty;
    }
  });
}
replaceCard();
const id = new URLSearchParams(location.search).get("id");
const product = products.find((p) => p.id === id);
if (!product) {
  location.href = "./index.html";
}
const buttons = document.createElement("div");
buttons.className = "buttons";

const images = document.createElement("img");
images.className = "images";
images.src = product.images[0];
images.alt = product.name;

let setThumb;
const thumbs = product.images.map((src, index) => {
  const thumb = document.createElement("button");
  thumb.className = "thumb";
  const thumbImg = document.createElement("img");
  thumbImg.className = "thumbImg";
  thumbImg.src = src;
  thumbImg.alt = product.name;
  thumb.append(thumbImg);
  if (index === 0) {
    thumb.classList.add("selected");
    setThumb = thumb;
  }
  thumb.addEventListener("click", () => {
    images.src = src;
    setThumb.classList.remove("selected");
    thumb.classList.add("selected");
    setThumb = thumb;
  });
  return thumb;
});
buttons.append(...thumbs);
gallery.append(buttons, images);
const giftName = document.createElement("h1");
giftName.className = "giftName";
giftName.textContent = product.name;
const star = Math.round(product.rating);
const rating = document.createElement("p");
rating.textContent = `${"★".repeat(star)}${"☆".repeat(5 - star)}(${product.reviews} reviews)`;
rating.className = "rating";
mainContainer1.append(giftName, rating);
const price = document.createElement("p");
price.className = "price";
price.textContent = `${product.price}$`;
if (product.oldPrice) {
  const oldPrice = document.createElement("s");
  oldPrice.className = "oldPrice";
  oldPrice.textContent = `${product.oldPrice}$`;
  const percent = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );
  const discount = document.createElement("span");
  discount.className = "discount";
  discount.textContent = `${percent}%`;
  mainContainer2.append(price, oldPrice, discount);
}
mainText.textContent = product.longDescription;
if (product.inStock) {
  inStock.className = "inStock";
  inStock.textContent = "✅ inStock";
}
freeShoppingOrider.textContent = "free shopping order on 50$";
mainContent.append(inStock, " | ", freeShoppingOrider);
function showTotal() {
  let total = 0;
  products.forEach((item) => {
    total = total + item.qty;
  });
  counter.textContent = total;
}
showTotal();
number.textContent = product.qty;
function showButtons() {
  number.textContent = product.qty;
  if (product.qty === 0) {
    counterContainer.hidden = true;
    addBtn.hidden = false;
  } else {
    counterContainer.hidden = false;
    addBtn.hidden = true;
  }
}
showButtons();
addBtn.addEventListener("click", () => {
  product.qty = 1;
  saveCard();
  showTotal();
  showButtons();
});
minusButton.addEventListener("click", () => {
  if (product.qty > 0) {
    product.qty--;
    number.textContent = product.qty;
    saveCard();
    showTotal();
    showButtons();
  }
});
plusButton.addEventListener("click", () => {
  product.qty++;
  number.textContent = product.qty;
  saveCard();
  showTotal();
  showButtons();
});
const params = new URLSearchParams(location.search);
function saveTab(index) {
  params.set("tab", index);
  history.replaceState(null, "", "?" + params.toString());
}
function loadTab() {
  return Number(params.get("tab")) || 0;
}
descriptBox.addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = product.longDescription;
  tabContainer.replaceChildren(p);
});
specificBox.addEventListener("click", () => {
  const ul = document.createElement("ul");
  ul.className = "ul";
  const items = product.specs.map(([label, value]) => {
    const li = document.createElement("li");
    li.textContent = `${label}: ${value}`;
    return li;
  });
  ul.append(...items);
  tabContainer.replaceChildren(ul);
});
reviewsBox.addEventListener("click", () => {
  const review = document.createElement("p");
  review.textContent = `reviews (${product.rating})`;
  tabContainer.replaceChildren(review);
});
const tab = [descriptBox, specificBox, reviewsBox];
tab.forEach((result, index) => {
  result.addEventListener("click", () => {
    saveTab(index);
    tab.forEach((t) => {
      t.classList.toggle("selected", t === result);
    });
  });
});
tab[loadTab()].click();
const boxTitle = document.createElement("h2");
boxTitle.textContent = "what's in the box";
box.before(boxTitle);
product.box.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item;
  box.append(li);
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    location.reload();
  }
});
