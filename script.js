function showPage(num) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page" + num).classList.add("active");
}

function startSite() {
  showPage(2);
  nextSentence();
}

/* FORCE PLAY MUSIC ON FIRST USER CLICK ANYWHERE */
document.addEventListener("click", function () {
  const music = document.getElementById("music");
  if (music.paused) {
    music.play().catch(() => {});
  }
}, { once: true });

/* Messages */
let sentences = [
  "Baidehi its been a month since we are in a relationship ❤️",
  "In these 30 days you made me a better person 💗",
  "Talking to you makes my days happier 😍",
  "Thank you for being my princess 👑"
];

let index = 0;
function nextSentence() {
  const text = document.getElementById("sentenceText");
  text.innerText = sentences[index];
  index++;
  if (index === sentences.length) {
    document.getElementById("msgBtn").style.display = "none";
    document.getElementById("pageBtn").style.display = "inline-block";
  }
}

/* Q/A */
function toggle(el) {
  let ans = el.querySelector(".answer");
  ans.style.display = ans.style.display === "block" ? "none" : "block";
}

/* Hearts animation on form submit */
const messageForm = document.getElementById("messageForm");
messageForm.addEventListener("submit", function (e) {
  const textarea = messageForm.querySelector("textarea");
  document.getElementById("finalMessage").innerHTML = `
    <p>Your message: "${textarea.value}"</p>
    <p>Happy 1 Month Baidehi ❤️</p>
  `;
  for (let i = 0; i < 120; i++) {
    setTimeout(createHeart, i * 25);
  }
});

/* Hearts animation */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);
  setTimeout(() => { heart.remove() }, 4000);
}
setInterval(createHeart, 200);