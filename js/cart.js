/* ==========================================================================
   КАНВА — логика корзины
   Корзина хранится в localStorage и используется на всех страницах.
   Формат элемента: { id, size, color, qty }
   ========================================================================== */

const CART_KEY = "canva_cart_v1";
const WHATSAPP_NUMBER = "508595899";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function cartLineKey(id, size, color) {
  return id + "__" + size + "__" + color;
}

function addToCart(id, size, color, qty) {
  const cart = getCart();
  const key = cartLineKey(id, size, color);
  const existing = cart.find((l) => cartLineKey(l.id, l.size, l.color) === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, size, color, qty });
  }
  saveCart(cart);
}

function updateCartQty(id, size, color, qty) {
  let cart = getCart();
  const key = cartLineKey(id, size, color);
  if (qty <= 0) {
    cart = cart.filter((l) => cartLineKey(l.id, l.size, l.color) !== key);
  } else {
    const line = cart.find((l) => cartLineKey(l.id, l.size, l.color) === key);
    if (line) line.qty = qty;
  }
  saveCart(cart);
}

function removeFromCart(id, size, color) {
  const key = cartLineKey(id, size, color);
  const cart = getCart().filter((l) => cartLineKey(l.id, l.size, l.color) !== key);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function cartCount() {
  return getCart().reduce((sum, l) => sum + l.qty, 0);
}

function cartTotal() {
  return getCart().reduce((sum, l) => {
    const p = findProduct(l.id);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
}

function updateCartBadge() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    const count = cartCount();
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

/* Формирует текст заказа и открывает WhatsApp */
function sendOrderToWhatsApp(customer) {
  const cart = getCart();
  const lines = cart.map((l, i) => {
    const p = findProduct(l.id);
    const name = p ? p.title : l.id;
    const price = p ? p.price : 0;
    return `${i + 1}. ${name} — ${l.size}, ${l.color} × ${l.qty} = ${formatPrice(price * l.qty)}`;
  });

  const text =
    `Новый заказ — КАНВА%0A%0A` +
    `Имя: ${encodeURIComponent(customer.name)}%0A` +
    `Телефон: ${encodeURIComponent(customer.phone)}%0A` +
    `Адрес: ${encodeURIComponent(customer.address)}%0A` +
    (customer.comment ? `Комментарий: ${encodeURIComponent(customer.comment)}%0A` : "") +
    `%0AСостав заказа:%0A` +
    lines.map(encodeURIComponent).join("%0A") +
    `%0A%0AИтого: ${encodeURIComponent(formatPrice(cartTotal()))}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  window.open(url, "_blank");
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
