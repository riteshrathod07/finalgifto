let points = 0;
let popped = 0;
let candlesOut = false;
let giftOpened = false;

const colors = [
  "#ff5fa2", "#a875ff", "#55d6ff",
  "#ffd166", "#ff86d5", "#8bffbd"
];

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateScore(amount) {
  points += amount;
  document.getElementById("score").textContent = "⭐ " + points;
}

function toast(message) {
  const element = document.getElementById("toast");
  element.textContent = message;
  element.style.display = "block";

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    element.style.display = "none";
  }, 1800);
}

function sound(frequency = 600) {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gain.gain.setValueAtTime(0.12, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      context.currentTime + 0.2
    );

    oscillator.start();
    oscillator.stop(context.currentTime + 0.2);
    oscillator.onended = () => context.close();
  } catch (error) {
    // Sound is optional.
  }
}

function confetti(count = 100) {
  const colors = [
    "#ff5fa2", "#ffd166", "#a875ff",
    "#55d6ff", "#ffffff", "#8bffbd"
  ];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDuration =
      (2 + Math.random() * 2) + "s";

    piece.style.animationDelay = Math.random() * 0.7 + "s";

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 5000);
  }
}

function startGame() {
  sound(700);
  showScreen("balloons");
  createBalloons();
}

function createBalloons() {
  const arena = document.getElementById("balloonArena");
  arena.innerHTML = "";

  popped = 0;
  updateBalloonProgress();

  for (let i = 0; i < 10; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.background = colors[i % colors.length];
    balloon.style.animationDelay = (Math.random() * 1.5) + "s";

    balloon.addEventListener("click", () => {
      if (balloon.classList.contains("popped")) return;

      balloon.classList.add("popped");
      balloon.textContent = "✨";

      popped++;
      updateScore(10);
      sound(500 + popped * 30);
      updateBalloonProgress();

      if (popped === 10) {
        setTimeout(() => {
          toast("LEVEL 01 COMPLETE! 🎉");
          confetti(40);

          setTimeout(() => {
            createCandles();
            showScreen("cake");
          }, 1500);
        }, 400);
      }
    });

    arena.appendChild(balloon);
  }
}

function updateBalloonProgress() {
  document.getElementById("balloonCount").textContent =
    popped + " / 10 POPPED";

  document.getElementById("balloonProgress").style.width =
    (popped * 10) + "%";
}

function createCandles() {
  const container = document.getElementById("candles");
  container.innerHTML = "";

  for (let i = 0; i < 18; i++) {
    const candle = document.createElement("div");
    candle.className = "candle";

    const flame = document.createElement("div");
    flame.className = "flame";

    candle.appendChild(flame);
    container.appendChild(candle);
  }

  document.getElementById("candleCount").textContent =
    "18 CANDLES LEFT 🕯️";

  document.getElementById("blowBtn").disabled = false;
  document.getElementById("blowBtn").textContent =
    "💨 BLOW OUT THE CANDLES";

  candlesOut = false;
}

function blowCandles() {
  if (candlesOut) return;

  candlesOut = true;

  document.querySelectorAll(".flame").forEach(flame => {
    flame.remove();
  });

  document.getElementById("candleCount").textContent =
    "ALL 18 CANDLES BLOWN OUT! 🎉";

  document.getElementById("blowBtn").textContent =
    "WISH GRANTED! ✨";

  document.getElementById("blowBtn").disabled = true;

  updateScore(180);
  sound(900);
  confetti(100);

  toast("18 YEARS. 18 WISHES. 💖");

  setTimeout(() => {
    showScreen("gift");
  }, 2500);
}

function openGift() {
  if (giftOpened) return;

  giftOpened = true;

  document.getElementById("giftBox").classList.add("hidden");
  document.getElementById("giftReveal").classList.remove("hidden");

  updateScore(100);
  sound(1000);
  confetti(80);
}

function finishGift() {
  sound(800);
  confetti(150);
  updateScore(200);

  setTimeout(() => {
    showScreen("final");
    confetti(150);
  }, 400);
}

function celebrate() {
  confetti(200);
  sound(1000);
  toast("HAPPY BIRTHDAY JEEVIKA! 🎂💖");
}