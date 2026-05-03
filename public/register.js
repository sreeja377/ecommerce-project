function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        alert(data.error);
      } else {
        alert("Registered successfully 🎉");
        window.location.href = "/login.html";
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