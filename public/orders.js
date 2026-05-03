const container = document.getElementById("orders");

fetch("/api/orders")
  .then(res => res.json())
  .then(data => {
    data.forEach(order => {
      container.innerHTML += `
        <div class="cart-item">
          <h3>Order ID: ${order._id}</h3>
          <p>Total: ₹${order.total}</p>

          ${order.items.map(item => `
            <p>${item.name} - ${item.quantity} x ₹${item.price}</p>
          `).join("")}
        </div>
      `;
    });
  });
  function loadUser() {
  const name = localStorage.getItem("userName");

  if (name) {
    document.getElementById("user-name").innerText = "Hello, " + name;
    document.getElementById("login-link").style.display = "none";
  }
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  alert("Logged out");
  window.location.href = "/";
}

// run on page load
loadUser();