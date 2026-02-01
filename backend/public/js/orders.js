async function loadOrders() {
  const token = localStorage.getItem("token");
  if (!token) return;

  const res = await fetch("/api/orders/my", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const orders = await res.json();
  const container = document.getElementById("orders");
  container.innerHTML = "";

  if (!orders.length) {
    container.innerHTML = "<p>No orders found.</p>";
    return;
  }

  orders.forEach(order => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h3>Order ID: ${order._id}</h3>
      <p>Status: ${order.status}</p>
      <ul>
        ${order.items.map(i =>
          `<li>${i.name} — $${i.price} × ${i.quantity}</li>`
        ).join("")}
      </ul>
      <button onclick="deleteOrder('${order._id}')">Delete</button>
      <hr>
    `;

    container.appendChild(div);
  });
}

async function deleteOrder(id) {
  const token = localStorage.getItem("token");

  await fetch(`/api/orders/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });

  loadOrders();
}

loadOrders();
