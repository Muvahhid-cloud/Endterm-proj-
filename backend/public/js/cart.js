const cartContainer = document.getElementById("cart");
const totalEl = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---- RENDER CART ----
function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  if (!cart.length) {
    cartContainer.innerHTML = "<p>Your cart is empty</p>";
    totalEl.textContent = "Total: $0";
    return;
  }

  cart.forEach(item => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>$${item.price} × ${item.quantity}</p>
    `;
    cartContainer.appendChild(div);
  });

  totalEl.textContent = `Total: $${total.toFixed(2)}`;
}

// ---- PLACE ORDER ----
async function placeOrder() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Login first");
    return;
  }

  const res = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ items: cart })
  });

  if (!res.ok) {
    alert("Failed to place order");
    return;
  }

  localStorage.removeItem("cart");
  window.location.href = "/pages/Orders.html";
}

renderCart();
