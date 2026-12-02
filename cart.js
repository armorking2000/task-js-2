import { products } from "./products.js";
import { saveCart, replaceCart } from "./storage.js";
replaceCart(products);

const main = document.createElement("main");

const cartSection = document.createElement("section");
cartSection.id = "cart-section";

const cartLabel = document.createElement("p");
cartLabel.className = "cart-label";
cartLabel.textContent = "YOUR PICKS";

const cartTop = document.createElement("div");
cartTop.className = "cart-top";

const cartTitle = document.createElement("h1");
cartTitle.className = "cart-title";
cartTitle.textContent = "shopping cart";

const clearButton = document.createElement("button");
clearButton.className = "clear-btn";
clearButton.textContent = "clear all";
clearButton.toggleAttribute("hidden", products.qty === 0)
//append cartTop
cartTop.append(cartTitle, clearButton);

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
subtotalRow.hidden = true;

const subtotalLabel = document.createElement("span");
subtotalLabel.textContent = "subtotal";

const subtotalValue = document.createElement("strong");
subtotalValue.textContent = "$0";
subtotalRow.append(subtotalLabel, subtotalValue);

function updateCart(product) {
  let totalCount = 0;
  let totalPrice = 0;
  for (const p of products) {
    totalCount += p.qty;
    totalPrice += p.qty * p.price;
  }
  document.querySelector(".cart-badge").textContent = totalCount;
  subtotalLabel.textContent = `${totalCount}`;
  subtotalValue.textContent = `${totalPrice}`;
  emptyMessage.toggleAttribute("hidden", totalCount > 0);
  saveCart(products);
}
function mainItem(product) {
  const cartItem = document.createElement("div");
  cartItem.className = "cart-item";

  const name = document.createElement("span");
  name.textContent = product.name;

  const price = document.createElement("span");
  price.textContent = `$${product.qty * product.price}`;

  const removeButton = document.createElement("button");
  removeButton.className = "remove-btn";
  removeButton.textContent = "remove";
  removeButton.addEventListener("click", () => {
    product.qty = 0;
    renderCart();
  });

  cartItem.append(name, price, removeButton);
  return cartItem;
}
cartSection.append(cartLabel, cartTop, emptyMessage, cartList, subtotalRow);

const backLink = document.createElement("a");
backLink.className = "back-link";

clearButton.addEventListener("click", () => {
  for (const p of products) {
    p.qty = 0;
  }
  renderCart();
});
renderCart();

function renderCart() {
  const selected = products.filter((p) => p.qty > 0);
  cartList.replaceChildren(...selected.map(mainItem));

  const totalPrice = selected.reduce((sum, p) => sum + p.qty * p.price, 0);

  subtotalValue.textContent = `$${totalPrice}`;
  emptyMessage.toggleAttribute("hidden", selected.length > 0);
  subtotalRow.toggleAttribute("hidden", selected.length === 0);

  saveCart(products);
}

main.append(cartSection, backLink);
document.body.appendChild(main);
