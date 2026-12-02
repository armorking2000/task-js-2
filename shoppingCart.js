import { products } from "./products.js";
import { saveCart } from "./storage.js";

const main = document.createElement("main")

export const cartSection = document.createElement("section")
cartSection.id = "cart-section"

const cartLabel = document.createElement("p")
cartLabel.className = "cart-label"
cartLabel.textContent = "YOUR PICKS"

const cartTitle = document.createElement("h1")
cartTitle.className = "cart-title"
cartTitle.textContent = "shopping cart"

const clearButton = document.createElement("button")
clearButton.className = "calear-btn"
clearButton.textContent = "clear all"
cartSection.append(cartLabel, cartTitle, clearButton)


main.append(cartSection)
document.body.appendChild(main)