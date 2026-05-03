const container = document.getElementById("product-detail");

// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

let quantity = 1;

// Fetch product details
fetch(`/api/products/${id}`)
  .then(res => {
    if (!res.ok) throw new Error("Failed to fetch product");
    return res.json();
  })
  .then(product => {
    if (!product) {
      container.innerHTML = "<h2>Product not found</h2>";
      return;
    }

    /*container.innerHTML = `
      <div class="product-detail-card">
        
        <!-- IMAGE -->
        <img src="http://localhost:5000${product.image}" />

        <!-- DETAILS -->
        <div>
          <h2>${product.name}</h2>
          <p style="color:#b12704; font-size:20px;">₹${product.price}</p>

          <!-- ⭐ RATING -->
          <div style="color: orange; margin: 10px 0;">⭐⭐⭐⭐☆</div>

          <!-- QUANTITY -->
          <div class="quantity-box">
            <button onclick="decreaseQty()">-</button>
            <span id="qty">1</span>
            <button onclick="increaseQty()">+</button>
          </div>

          <br>

          <!-- BUTTONS -->
          <button onclick="addToCart('${product._id}', ${product.price}, '${product.name}')">
            Add to Cart 🛒
          </button>

          <button class="buy-now" onclick="buyNow('${product._id}', ${product.price}, '${product.name}')">
            Buy Now ⚡
          </button>
        </div>

      </div>
    `;
    container.innerHTML = `
  <div class="product-detail-card">

    <!-- LEFT: IMAGE -->
    <img src="http://localhost:5000${product.image}" />

    <!-- RIGHT: DETAILS -->
    <div>

      <h2>${product.name}</h2>

      <div style="color: orange;">⭐⭐⭐⭐☆</div>

      <!-- ✅ BUY BOX -->
      <div class="buy-box">

        <p class="price">₹${product.price}</p>

        <div class="quantity-box">
          <button onclick="decreaseQty()">-</button>
          <span id="qty">1</span>
          <button onclick="increaseQty()">+</button>
        </div>

        <br>

        <button onclick="addToCart('${product._id}', ${product.price}, '${product.name}')">
          Add to Cart 🛒
        </button>

        <button class="buy-now" onclick="buyNow('${product._id}', ${product.price}, '${product.name}')">
          Buy Now ⚡
        </button>

      </div>

    </div>
  </div>
`;*/
container.innerHTML = `
  <div class="product-detail-card">

    <!-- LEFT SIDE: IMAGE -->
    <img src="http://localhost:5000${product.image}" />

    <!-- RIGHT SIDE: DETAILS -->
    <div>

      <h2>${product.name}</h2>

      <div style="color: orange;">⭐⭐⭐⭐☆</div>

      <!-- ✅ ADD BUY BOX EXACTLY HERE -->
      <div class="buy-box">

        <p class="price">₹${product.price}</p>

        <p class="discount">M.R.P: <span>₹${product.price + 2000}</span></p>
        <p class="offer">Save ₹2000 (10% off)</p>

        <p class="stock">✔ In Stock</p>

        <p class="delivery">🚚 FREE Delivery in 2-3 days</p>

        <div class="quantity-box">
          <button onclick="decreaseQty()">-</button>
          <span id="qty">1</span>
          <button onclick="increaseQty()">+</button>
        </div>

        <button onclick="addToCart('${product._id}', ${product.price}, '${product.name}')">
          Add to Cart 🛒
        </button>

        <button class="buy-now" onclick="buyNow('${product._id}', ${product.price}, '${product.name}')">
          Buy Now ⚡
        </button>

      </div>

    </div>

  </div>
`;
  })  

 
  .catch(err => {
    console.error("Error:", err);
    container.innerHTML = "<h2>Error loading product</h2>";
  });


// ➕ Increase Quantity
function increaseQty() {
  quantity++;
  document.getElementById("qty").innerText = quantity;
}

// ➖ Decrease Quantity
function decreaseQty() {
  if (quantity > 1) {
    quantity--;
    document.getElementById("qty").innerText = quantity;
  }
}

// 🛒 Add to Cart
function addToCart(id, price, name) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    productId: id,
    name: name,
    price: price,
    quantity: quantity
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart 🛒");
}

// ⚡ Buy Now
function buyNow(id, price, name) {
  let cart = [];

  cart.push({
    productId: id,
    name: name,
    price: price,
    quantity: quantity
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  // Redirect to cart page
  window.location.href = "/cart.html";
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