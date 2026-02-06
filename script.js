// ===============================
// PAGE 1 SCRIPT – VALENTINE QUESTION
// ===============================

// YES button click → confetti + redirect
function yesClicked() {
  confettiBlast();

  setTimeout(() => {
    window.location.href = "love.html";
  }, 1500);
}

// NO button funny behavior
const noBtn = document.getElementById("noBtn");

let noScale = 1;
let texts = [
  "NO 😜",
  "Are you sure? 😢",
  "Really? 🥺",
  "Think again 💔",
  "Pleaseeee 😭"
];

let textIndex = 0;

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    // shrink button
    noScale -= 0.1;
    if (noScale < 0.4) noScale = 0.4;
    noBtn.style.transform = `scale(${noScale})`;

    // change text
    textIndex = (textIndex + 1) % texts.length;
    noBtn.innerText = texts[textIndex];

    // move randomly
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });
}

// CONFETTI EFFECT
function confettiBlast() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 2000);
  }
}

// Fireworks on love page load
if (window.location.pathname.includes("love.html")) {
  confettiBlast();
}

// Mobile-only message
if (window.innerWidth < 768) {
  const msg = document.getElementById("mobileMsg");
  if (msg) msg.classList.remove("hidden");
}
function startLove() {
  // play music
  const music = document.getElementById("bgMusic");
  if (music) music.play();

  // show love letter
  document.getElementById("letter")?.classList.remove("hidden");

  // show images
  document.getElementById("gallery")?.classList.remove("hidden");

  // show ending text
  document.getElementById("ending")?.classList.remove("hidden");
}
// Mobile-only surprise message
if (window.innerWidth < 768) {
  const msg = document.getElementById("mobileMsg");
  if (msg) msg.classList.remove("hidden");
}
