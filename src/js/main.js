if (!Auth.isLoggedIn()) {
    window.location.replace("src/pages/login.html")
} else {
    // User is logged in.
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", function() {
    Auth.Logout();
    window.location.replace("src/pages/login.html");
});