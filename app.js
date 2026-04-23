let count = 0;
let cartItems = [];

function addToCart(item) {
  count++;
  cartItems.push(item);

  document.getElementById("cart-count").innerText = count;

  const list = document.getElementById("cart-list");
  const li = document.createElement("li");
  li.textContent = item;
  list.appendChild(li);
}

// Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("SW Registered"));
}