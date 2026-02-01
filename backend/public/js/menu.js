const menuList = document.getElementById("menu-list");

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(i => i.productId === product._id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart(cart);
  alert(`${product.name} added to cart`);
}

async function loadMenu() {
  const res = await fetch("/api/products");
  const products = await res.json();

  menuList.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "menu-card";

    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.category}</p>
      <p>$${product.price}</p>
      <button>Add to Cart</button>
    `;

    card.querySelector("button").onclick = () => addToCart(product);
    menuList.appendChild(card);
  });
}

loadMenu();
