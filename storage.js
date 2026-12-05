const KEY = "cart";

export function saveCart(products) {
  const card = products
    .map(({ id, qty }) => ({ qty, id }))
    .filter((p) => p.qty);

  if (card.length === 0) {
    localStorage.removeItem(KEY);
  } else {
    localStorage.setItem(KEY, JSON.stringify(card));
  }
}

export function loadCart() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function replaceCart(products) {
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

const TAB_KEY = "description";

export function saveTab(index) {
  localStorage.setItem(TAB_KEY, index);
}
export function loadTab() {
  return Number(localStorage.getItem(TAB_KEY)) || 0;
}
