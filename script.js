
// Welcome message
console.log("Welcome to Aryan's Portfolio!");

// Smooth navigation
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigating to: " + this.textContent);
    });
});
