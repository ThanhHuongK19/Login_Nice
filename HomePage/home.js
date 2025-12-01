function goTo(page) {
  window.location.href = page;
}

document.getElementById("logoutBtn").addEventListener("click", function () {
  if (confirm("Are you sure you want to log out?")) {
    window.location.href = "login.html";
  }
});
