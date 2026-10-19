


// U CAN ADD THINGS HERE vvvvvvvvvvvvv
const items = [
  { name: "Cute Carrot I", img: "img/Carrot-1.png", target: true, x: 100, y: 100 },
  { name: "Cute Carrot II", img: "img/Carrot-2.png", target: true, x: 350, y: 220 },
                                //note how this is target: false vvvvvvv
  { name: "IMPOSTER CARROT", img: "img/decoy.png", target: false, x: 620, y: 380 }
];

// next level link vvvvvvvvvvv
const nextLevel = "next/index.html";
// next level link ^^^^^^^^^^







// da variables ((u dont need to change
const gameArea = document.getElementById("gameArea");
const meeLives = document.getElementById("lives");
const miiTargets = document.getElementById("targets");
const daScoreContainer = document.getElementById("score");
const daTimeIGot = document.getElementById("time");
const WeeLittlepopup = document.getElementById("popup");
const MiipopupTexto = document.getElementById("popupText");
const LogansNextBtn = document.getElementById("nextBtn");

// da variables of numerical value vvvvvv
let score = 0, lives = 3, found = 0, time = 0, timer, gameOver = false;
const totalTargets = items.filter(item => item.target).length;

// bunch a code vvvvvv
function addDaIconz(container, src, alt, id) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  img.className = "icon";
  if (id) img.id = id;
  container.appendChild(img);
}

function displayDaLives() {
  meeLives.innerHTML = "";
  for (let i = 0; i < lives; i++) addDaIconz(meeLives, "img/heart.png", "life");
}

function displayDaTargets() {
  miiTargets.innerHTML = "";
  items.forEach((item, index) => {
    if (item.target) addDaIconz(miiTargets, "img/question-mark.png", "hidden target", `target-${index}`);
  });
}

function endMyGamePlz(won) {
  gameOver = true;
  clearInterval(timer);
  MiipopupTexto.textContent = `${won ? "YAYya! You found all the items!" : "Game over!"} Score: ${score}. Time: ${time}s.`;
  LogansNextBtn.textContent = won ? "Click to Continue" : "Try Again";
  WeeLittlepopup.classList.add("show");
}

function addDaItemz(item, index) {
  const button = document.createElement("button");
  button.className = "item";
  button.style.left = `${item.x}px`;
  button.style.top = `${item.y}px`;
  const image = document.createElement("img");
  image.src = item.img;
  image.alt = item.name;
  button.appendChild(image);

  button.addEventListener("click", () => {
    if (gameOver || button.classList.contains("found")) return;
    button.classList.add("found");
    if (item.target) {
      daScoreContainer.textContent = ++score;
      found++;
      document.getElementById(`target-${index}`).src = item.img;
      if (found === totalTargets) endMyGamePlz(true);
    } else if (--lives <= 0) {
      displayDaLives();
      endMyGamePlz(false);
    } else {
      displayDaLives();
    }
  });
  gameArea.appendChild(button);
}

function startMyGamePlz() {
  clearInterval(timer);
  gameArea.innerHTML = "";
  score = found = time = 0;
  lives = 3;
  gameOver = false;
  daScoreContainer.textContent = daTimeIGot.textContent = "0";
  WeeLittlepopup.classList.remove("show");
  displayDaLives();
  displayDaTargets();
  items.forEach(addDaItemz);
  timer = setInterval(() => {
    if (!gameOver) daTimeIGot.textContent = ++time;
  }, 1000);
}

LogansNextBtn.addEventListener("click", () => {
  if (gameOver && found === totalTargets) window.location.href = nextLevel;
  else startMyGamePlz();
});

startMyGamePlz();
