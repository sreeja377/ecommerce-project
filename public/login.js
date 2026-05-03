/*function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        alert(data.error);
      } else {
        localStorage.setItem("token", data.token);
        alert("Login successful ✅");
        window.location.href = "/";
      }
    });
}*/
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        alert(data.error);
      } else {
        // ✅ save token + name
        localStorage.setItem("token", data.token);
        localStorage.setItem("userName", data.name);

        alert("Login successful ✅");
        window.location.href = "/";
      }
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