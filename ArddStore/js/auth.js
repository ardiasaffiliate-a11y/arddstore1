// DAFTAR
function register() {
  const wa = document.getElementById("wa").value;
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (!wa || !email || !pass || !confirm) {
    alert("Semua kolom wajib diisi!");
    return;
  }

  if (pass !== confirm) {
    alert("Password tidak sama!");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.email === email)) {
    alert("Email sudah terdaftar!");
    return;
  }

  users.push({
    wa,
    email,
    password: pass
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Daftar berhasil! Silakan login.");
  window.location.href = "login.html";
}

// LOGIN
function login() {
  const email = document.getElementById("loginEmail").value;
  const pass = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    u => u.email === email && u.password === pass
  );

  if (!user) {
    alert("Email atau password salah!");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  alert("Login berhasil!");
  window.location.href = "index.html";
}
