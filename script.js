console.log("GOLDEN FIT is working!");

const joinButton = document.getElementById("joinBtn");

joinButton.addEventListener("click", function () {
    alert("Thanks for your interest in GOLDEN FIT! 💪");
});

const themeButton = document.getElementById("themeBtn");
const mainBody = document.getElementById("mainBody");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    mainBody.classList.add("light-mode");
    themeButton.textContent = "🌙 Dark Mode";
}

themeButton.addEventListener("click", function () {
    mainBody.classList.toggle("light-mode");

    if (mainBody.classList.contains("light-mode")) {
        themeButton.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    } else {
        themeButton.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    }
});
const membershipPlan = document.getElementById("membershipPlan");
const totalPrice = document.getElementById("totalPrice");
const durationText = document.getElementById("durationText");

membershipPlan.addEventListener("change", function () {
    totalPrice.textContent = "Total: ₹" + membershipPlan.value;

    if (membershipPlan.value === "999") {
        durationText.textContent = "1 month";
    } else if (membershipPlan.value === "2499") {
        durationText.textContent = "3 months";
    } else {
        durationText.textContent = "12 months";
    }
}); 