import { products } from "./products.js";
const cardContainer = document.querySelector("#cardContainer");
const cardLabel = document.querySelector(".cardLabel");
const totalPrice = document.querySelector(".totalPrice");
const clearButton = document.querySelector(".clearButton");
const iconShop = document.querySelector(".iconShop");
function saveCard() {
  const key = products.map(({ id, qty }) => ({ id, qty })).filter((p) => p.qty);
  if (key.length === 0) {
    localStorage.removeItem("key");
  } else {
    localStorage.setItem("key", JSON.stringify(key));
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
  loadCard().forEach(({ qty, id }) => {
    const found = products.find((p) => p.id === id);
    if (found) {
      found.qty = qty;
    }
  });
}
replaceCard();
let total = 0;
function checkEmpty() {
  iconShop.hidden = total !== 0;
  cardLabel.hidden = total === 0;
}
products.forEach((p) => {
  saveCard(products);
  if (p.qty > 0) {
    saveCard(products);
    const row = document.createElement("div");
    row.className = "row";
    const name = document.createElement("span");
    name.textContent = p.name;
    const quantity = document.createElement("span");
    quantity.textContent = p.qty;
    const price = document.createElement("span");
    price.textContent = `${p.price}$`;
    total += p.qty * p.price;
    const removeButton = document.createElement("button");
    row.append(name, quantity, price, removeButton);
    cardContainer.append(row);
    removeButton.className = "remove-button";
    removeButton.textContent = "remove";
    removeButton.addEventListener("click", () => {
      total -= p.qty * p.price;
      p.qty = 0;
      saveCard();
      row.remove();
      totalPrice.textContent = total;
      checkEmpty();
    });
  }
});
totalPrice.textContent = total;
checkEmpty();
clearButton.addEventListener("click", () => {
  products.forEach((p) => {
    p.qty = 0;
  });
  saveCard(products);
  cardContainer.textContent = "";
  total = 0;
  totalPrice.textContent = total;
  checkEmpty();
});
