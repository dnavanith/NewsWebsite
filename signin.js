document.getElementById("signInForm").addEventListener("submit", function(event) {
    event.preventDefault();
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    console.log("Signing in with email:", email, "and password:", password);
    
    if (email === "example@example.com" && password === "password") {
        window.location.href = "webdevmp.html";
    } else {
        alert("Invalid email or password. Please try again.");
    }
});
