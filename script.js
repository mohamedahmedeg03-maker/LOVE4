const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionCard = document.getElementById("questionCard");
const answer = document.getElementById("answer");
const hint = document.getElementById("hint");

function moveNoButton() {
  // خلي زر No يهرب لمكان عشوائي داخل الشاشة
  const margin = 18;
  const maxX = Math.max(margin, window.innerWidth - noBtn.offsetWidth - margin);
  const maxY = Math.max(margin, window.innerHeight - noBtn.offsetHeight - margin);
  noBtn.style.position = "fixed";
  noBtn.style.left = (margin + Math.random() * (maxX - margin)) + "px";
  noBtn.style.top = (margin + Math.random() * (maxY - margin)) + "px";
  hint.textContent = "لأ لأ… مفيش No يا مي 😜 جربي Yes!";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", function(event) {
  event.preventDefault();
  moveNoButton();
}, { passive: false });
noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", function() {
  questionCard.classList.add("hidden");
  answer.classList.remove("hidden");
});
