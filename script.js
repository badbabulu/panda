function yesClicked() {
  document.getElementById("result").classList.remove("hidden");
}

function moveNo() {
  const btn = document.getElementById("noBtn");
  btn.style.position = "absolute";
  btn.style.top = Math.random() * 80 + "%";
  btn.style.left = Math.random() * 80 + "%";
}

function openGift() {
  alert("Surprise 😈 You're mine forever 💖");
}

function openNote() {
  document.getElementById("note").classList.remove("hidden");
}
