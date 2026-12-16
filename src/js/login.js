if (Auth.isLoggedIn()) {
    window.location.replace("../../index.html")
} else {
    // User is not logged in.
}

// Logout
document.getElementById("loginBtn").addEventListener("click", function() {
    Auth.Login();
    window.location.replace("../../index.html");
});