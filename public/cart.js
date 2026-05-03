/*let cart = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

// Display cart
function displayCart() {
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    container.innerHTML += `
      <div class="product-card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  totalEl.innerText = "Total: ₹" + total;
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Place order
function placeOrder() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: "user123",
      products: cart,
      totalAmount: total
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("✅ Order placed!");
    localStorage.removeItem("cart");
    window.location.href = "/";
  });
}

displayCart();*/
const container = document.getElementById("cart-container");
const totalEl = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<h2>Your cart is empty</h2>";
    totalEl.innerText = "";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    let itemTotal = item.price * item.quantity;
    total += itemTotal;

    /*container.innerHTML += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <p>Total: ₹${itemTotal}</p>

        <button onclick="removeItem(${index})">Remove ❌</button>
      </div>
    `;*/
    container.innerHTML += `
  <div class="cart-item">
    <div>
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
    </div>

    <div>
      <p>Qty: ${item.quantity}</p>
      <p>Total: ₹${item.price * item.quantity}</p>
      <button onclick="removeItem(${index})">Remove</button>
    </div>
  </div>
`;
  });

  totalEl.innerText = "Grand Total: ₹" + total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

displayCart();


  function checkout() {
  const token = localStorage.getItem("token");

  // ❌ NOT LOGGED IN
  if (!token) {
    alert("Please login to continue");
    window.location.href = "/login.html";
    return;
  }

  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
  });

  fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // ✅ send token to backend
      "Authorization": token
    },
    body: JSON.stringify({
      items: cart,
      total: total
    })
  })
    .then(res => res.json())
    .then(data => {
      alert("Order placed successfully 🎉");
      localStorage.removeItem("cart");
      window.location.href = "/orders.html";
    })
    .catch(err => console.error(err));
}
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