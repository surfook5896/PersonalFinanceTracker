const Auth = {

    // Checks if user is logged in.
    isLoggedIn() {
        return sessionStorage.getItem("loggedIn") == "true";
    },

    // Login
    Login() {
        sessionStorage.setItem("loggedIn", "true");
    },
    
    // Logout
    Logout() {
        sessionStorage.removeItem("loggedIn");
    }
}