let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO
let count = 0; //To Track Draw

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      //playerO
      box.innerText = "O";
      turnO = false;
    } else {
      //playerX
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
const bgMusic = document.getElementById("bg-music");
const soundBtn = document.getElementById("sound-btn");
const volumeSlider = document.getElementById("volume-slider");

let isSoundOn = true;
let isMusicStarted = false; // To check if music started once

// 🎧 Start music on first user interaction
function startMusicOnce() {
  if (!isMusicStarted) {
    bgMusic.volume = volumeSlider.value;
    bgMusic.play().then(() => {
      console.log("Music started");
    }).catch((err) => {
      console.log("Music play failed:", err);
    });
    isMusicStarted = true;
  }
}

// Bind to any user interaction (click anywhere)
window.addEventListener("click", startMusicOnce, { once: true });

// 🔊 Toggle Sound On/Off
soundBtn.addEventListener("click", () => {
  if (!isMusicStarted) startMusicOnce(); // Ensure music starts on first click

  if (isSoundOn) {
    bgMusic.pause();
    soundBtn.textContent = "🔇";
  } else {
    bgMusic.play();
    soundBtn.textContent = "🔊";
  }
  isSoundOn = !isSoundOn;
});

// 🎚 Volume Control
volumeSlider.addEventListener("input", () => {
  bgMusic.volume = volumeSlider.value;
});

