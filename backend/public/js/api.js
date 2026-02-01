const token = localStorage.getItem("token");

const loginLink = document.getElementById("login-link");
const registerLink = document.getElementById("register-link");
const logoutBtn = document.getElementById("logout-btn");

// USER LOGGED IN
if (token) {
  if (loginLink) loginLink.style.display = "none";
  if (registerLink) registerLink.style.display = "none";
  if (logoutBtn) logoutBtn.style.display = "inline-block";
}

// LOGOUT
if (logoutBtn) {
  logoutBtn.onclick = () => {
    localStorage.removeItem("token");
    window.location.href = "/pages/Login.html";
  };
}
