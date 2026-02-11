let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");
let finalDiv = document.getElementById("final");

let size = 18;
let maxSize = 60; // screen safe limit

let noTexts = [
    "No",
    "Please🥺",
    "Maan jao na",
    "Soch lo",
    "Last chance",
    "Pakka?☹️",
    "Dil tod doge?",
    "Itna attitude?",
    "Please yaar",
    "Ab toh haan bol do😩",
    "Last last chance",
    "Ab bhi no?🥹",
    "Khadoos😤",
    "ho to bahut bure wese tum",
];

let clickCount = 0;

noBtn.addEventListener("click", function() {

    if (size < maxSize) {
        size += 5;
        yesBtn.style.fontSize = size + "px";
    }

    clickCount++;

    if (clickCount < noTexts.length) {
        noBtn.innerText = noTexts[clickCount];
    } else {
        noBtn.style.display = "none";
    }
});

yesBtn.addEventListener("click", function() {
    document.querySelector(".container").innerHTML = `
        <h1>Yayyyy!! 💕</h1>
        <img src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif">
    `;
    startHearts();
});

function startHearts() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerText = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 20 + "px";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 300); // slightly slower for mobile performance
}
