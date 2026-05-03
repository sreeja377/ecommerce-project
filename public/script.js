let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("products");

fetch("/api/products")
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    displayProducts(data);
  });

function displayProducts(products) {
  container.innerHTML = "";

  products.forEach(product => {
    /*container.innerHTML += `
  <div class="product-card" onclick="viewProduct('${product._id}')">
   <img src="http://localhost:5000${product.image}" />
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
  </div>
`;*/
/*container.innerHTML += `
  <div class="product-card">
    <img src="http://localhost:5000${product.image}" onclick="viewProduct('${product._id}')" />

    <h3>${product.name}</h3>

    <!-- ⭐ ADD THIS LINE HERE -->
    <div style="color: orange;">⭐⭐⭐⭐☆</div>

    <p>₹${product.price}</p>

    <button onclick="addToCart('${product._id}', ${product.price}, '${product.name}')">
      Add to Cart 🛒
    </button>
  </div>
`;*/
container.innerHTML += `
  <div class="product-card">

    <img src="http://localhost:5000${product.image}" onclick="viewProduct('${product._id}')" />

    <h3>${product.name}</h3>

    <div class="rating">⭐⭐⭐⭐☆ <span>(234)</span></div>

    <p class="price">₹${product.price}</p>

    <button onclick="addToCart('${product._id}', ${product.price}, '${product.name}')">
      Add to Cart 🛒
    </button>

  </div>
`;
  });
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

// Redirect to product page
function viewProduct(id) {
  window.location.href = `/product.html?id=${id}`;
}

function addToCart(id, price, name) {
  cart.push({ productId: id, price, name });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart 🛒");
}

function searchProducts(keyword) {
  const filtered = allProducts.filter(product =>
    product.name.toLowerCase().includes(keyword.toLowerCase())
  );
  displayProducts(filtered);
}