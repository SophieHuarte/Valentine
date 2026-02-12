// ===============================
// ELEMENTS
// ===============================

const heart = document.getElementById("heart");
const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");
const proposal = document.getElementById("proposal");
const celebration = document.getElementById("celebration");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// ===============================
// GAME STATE
// ===============================

let score = 0;
let speed = 1500;
let heartInterval;

// ===============================
// START GAME
// ===============================

function startGame() {
  moveHeart();
  heart.classList.add("animate-pulse-glow");

  heartInterval = setInterval(() => {
    if (score < 14) moveHeart();
  }, speed);
}

startGame();

// ===============================
// MOVE HEART RANDOMLY
// ===============================

function moveHeart() {
  const maxX = gameArea.clientWidth - 60;
  const maxY = gameArea.clientHeight - 60;

  heart.style.left = Math.random() * maxX + "px";
  heart.style.top = Math.random() * maxY + "px";
}

// ===============================
// LEVEL UP FLOATING TEXT
// ===============================

function showLevelUp() {
  const levelText = document.createElement("div");
  levelText.textContent = "Level Up! 💕";
  levelText.style.position = "absolute";
  levelText.style.left = heart.style.left;
  levelText.style.top = heart.style.top;
  levelText.style.fontSize = "22px";
  levelText.style.color = "white";
  levelText.classList.add("animate-level-up");

  gameArea.appendChild(levelText);

  setTimeout(() => levelText.remove(), 1000);
}

// ===============================
// HEART CLICK
// ===============================
heart.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;

  const randomMessages = [
    "Too slow daddy 😔",
    "You're getting closer!",
    "You can do it daddy 💪",
    "Gambare Gambare 💪",
    "Almost there darling 😘!",
    "You're stealing my heart ❤️!"
  ];

  message.textContent =
    randomMessages[Math.floor(Math.random() * randomMessages.length)];

  showLevelUp();

  // 👉 stop normal phase at 13 and show decoys
  if (score === 13) {
    clearInterval(heartInterval);
    spawnDecoys();
    return;
  }

  // 👉 keep speed safe
  speed = Math.max(400, speed - 50);

  clearInterval(heartInterval);
  heartInterval = setInterval(moveHeart, speed);
});


// ===============================
// PHASE 2 — DECOY HEARTS
// ===============================

function spawnDecoys() {
  heart.style.display = "none";

  message.textContent = "Find the real heart 😏";

  for (let i = 0; i < 7; i++) {
    const decoy = document.createElement("div");
    decoy.textContent = "💖";
    decoy.style.position = "absolute";
    decoy.style.fontSize = "50px";
    decoy.style.left =
      Math.random() * (gameArea.clientWidth - 60) + "px";
    decoy.style.top =
      Math.random() * (gameArea.clientHeight - 60) + "px";
    decoy.style.cursor = "pointer";
    if (i === 2) {
      decoy.classList.add("animate-pulse-glow");
      decoy.onclick = () => {
        score++;                 // 👉 this makes score reach 14
        scoreDisplay.textContent = score;
        startDialogue();
      };
    }

    else {
      decoy.onclick = () => {
        message.textContent = "Nope 😜 Try again!";
      };
    }

    gameArea.appendChild(decoy);
  }
}

// ===============================
// PHASE 3 — DIALOGUE SEQUENCE
// ===============================

function startDialogue() {
  gameArea.innerHTML = "";
  message.textContent = "";

  const dialogues = [
    "Processing feelings… 💭",
    "Calculating love… 100% 💘",
    "You ready darling? 😘"
  ];

  let index = 0;

  function showNext() {
    if (index < dialogues.length) {
      const dialog = document.createElement("div");
      dialog.textContent = dialogues[index];
      dialog.style.fontSize = "24px";
      dialog.classList.add("animate-typewriter", "dialogue-text");
      gameArea.appendChild(dialog);

      index++;
      setTimeout(showNext, 1500);
    } else {
      setTimeout(showProposal, 1000);
    }
  }

  showNext();
}

// ===============================
// PHASE 4 — PROPOSAL
// ===============================

function showProposal() {
  gameArea.classList.add("hidden");
  proposal.classList.remove("hidden");
  proposal.classList.add("animate-bounce-in");
}

// "NO" BUTTON RUNS AWAY
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// ===============================
// PHASE 5 — CELEBRATION
// ===============================

yesBtn.addEventListener("click", () => {
  proposal.classList.add("hidden");
  celebration.classList.remove("hidden");
  celebration.classList.add("animate-bounce-in");

  launchConfetti();
  spawnFloatingHearts();
});

// ===============================
// CONFETTI EFFECT (DOM BASED)
// ===============================

function launchConfetti() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.background =
      `hsl(${Math.random() * 360}, 100%, 70%)`;
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10vh";
    confetti.style.borderRadius = "50%";
    confetti.style.animationDuration =
      3 + Math.random() * 3 + "s";
    confetti.classList.add("animate-confetti-fall");

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 6000);
  }
}

// ===============================
// FLOATING BACKGROUND HEARTS
// ===============================

function spawnFloatingHearts() {
  setInterval(() => {
    const bgHeart = document.createElement("div");
    bgHeart.textContent = "💗";
    bgHeart.style.position = "fixed";
    bgHeart.style.left = Math.random() * 100 + "vw";
    bgHeart.style.fontSize = 20 + Math.random() * 20 + "px";
    bgHeart.style.opacity = "0.6";
    bgHeart.style.animationDuration =
      6 + Math.random() * 5 + "s";

    bgHeart.classList.add("animate-float-heart");

    document.body.appendChild(bgHeart);

    setTimeout(() => bgHeart.remove(), 10000);
  }, 300);
}

// ===============================
// MOBILE SUPPORT (TOUCH)
// ===============================

heart.addEventListener("touchstart", (e) => {
  e.preventDefault();
  heart.click();
});
// ===============================
// SPAWN FLOATING BACKGROUND HEARTS
// ===============================

function spawnBackgroundHearts() {
  const container = document.createElement("div");
  container.classList.add("background-hearts");
  document.body.appendChild(container);

  setInterval(() => {
    const heart = document.createElement("div");
    heart.textContent = "💕";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 15 + Math.random() * 20 + "px";
    heart.style.animationDuration = 5 + Math.random() * 5 + "s";
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
  }, 300);
}

spawnBackgroundHearts();
