import { products } from "./products.js";
const Conunter = document.querySelector(".iconConunter");
const cardContainer = document.querySelector("#cardContainer");
const productsCount = document.querySelector(".products");
const inputSearch = document.getElementById("inputSearch");
const all = document.querySelector(".all");
const audio = document.querySelector(".audio");
const footwear = document.querySelector(".footwear");
const accessories = document.querySelector(".accessories");
const lifestyle = document.querySelector(".lifestyle");
productsCount.textContent = `${products.length} products`;

function saveCard(products) {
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
function replaceCard(products) {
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
replaceCard(products);
// create cards
function showProducts(list) {
  cardContainer.textContent = "";
  productsCount.textContent = `${list.length} products`;
  list.forEach((p) => {
    const cards = document.createElement("div");
    cards.className = "cards";
    const card = document.createElement("a");
    card.className = "card";
    card.href = `product.html?id=${p.id}`;
    const wrap = document.createElement("div");
    wrap.className = "wrap";
    const image = document.createElement("img");
    image.className = "image";
    image.src = p.image;
    image.alt = p.name;
    wrap.appendChild(image);
    if (p.badge !== "") {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = p.badge;
      wrap.appendChild(badge);
    }
    const info = document.createElement("div");
    info.className = "info";
    const category = document.createElement("span");
    category.textContent = p.category;
    const name = document.createElement("p");
    name.textContent = p.name;
    name.className = "name";
    const price = document.createElement("span");
    price.textContent = `${p.price}$`;
    price.className = "price";
    const description = document.createElement("span");
    description.textContent = p.description;
    description.className = "description";
    info.append(category, name, price, description);
    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.textContent = "add to cart";
    const quantityBox = document.createElement("div");
    quantityBox.className = "quantity-box";
    const minusButton = document.createElement("button");
    const minus = document.createElement("img");
    const quantity = document.createElement("span");
    const plusButton = document.createElement("button");
    const plus = document.createElement("img");
    minusButton.className = "minus-button";
    plusButton.className = "plus-button";
    minus.className = "minus";
    plus.className = "plus";
    minus.src = "./assets/icons/minus.svg";
    plus.src = "./assets/icons/plus.svg";
    minusButton.appendChild(minus);
    plusButton.appendChild(plus);
    quantityBox.append(minusButton, quantity, plusButton);
    function render() {
      quantity.textContent = p.qty;
      addButton.hidden = p.qty > 0;
      quantityBox.hidden = p.qty === 0;
      Conunter.textContent = loadCard().length;
    }
    addButton.addEventListener("click", () => {
      p.qty = 1;
      saveCard(products);
      render();
    });
    plusButton.addEventListener("click", () => {
      p.qty++;
      saveCard(products);
      render();
    });
    minusButton.addEventListener("click", () => {
      if (p.qty > 0) {
        p.qty--;
      }
      saveCard(products);
      render();
    });
    render();
    card.append(wrap, info);
    cards.append(card, addButton, quantityBox);
    cardContainer.appendChild(cards);
  });
}
showProducts(products);
//all(default)
all.addEventListener("click", () => {
  showProducts(products);
});
audio.addEventListener("click", () => {
  const result = products.filter((p) => p.category === "AUDIO");
  showProducts(result);
});
footwear.addEventListener("click", () => {
  const result = products.filter(
    (category) => category.category === "FOOTWEAR",
  );
  showProducts(result);
});
accessories.addEventListener("click", () => {
  const result = products.filter(
    (category) => category.category === "ACCESSORIES",
  );
  showProducts(result);
});
lifestyle.addEventListener("click", () => {
  const result = products.filter(
    (category) => category.category === "LIFESTYLE",
  );
  showProducts(result);
});
inputSearch.addEventListener("input", () => {
  const text = inputSearch.value.toLowerCase();
  const result = products.filter((p) => {
    return p.name.toLowerCase().includes(text);
  });
  showProducts(result);
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    location.reload();
  }
});
