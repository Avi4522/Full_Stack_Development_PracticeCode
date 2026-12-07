let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "green", "blue"];
let h3 = document.querySelector("h3");
let started = false;
let level = 0;

document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 300);
}

function levelUp() {
    userSeq = [];
    level++;

    h3.innerText = `Level ${level}`;   // ✅ update heading first
    console.log("Now at level:", level);

    let randInd = Math.floor(Math.random() * 4);
    let randColor = btns[randInd];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);

    // ✅ Flash AFTER a short delay so heading update is visible
    setTimeout(() => btnFlash(randBtn), 500);
}

function checkAns() {
    let idx = userSeq.length - 1;

    if (gameSeq[idx] === userSeq[idx]) {
        console.log("Correct!");
        if (userSeq.length === gameSeq.length) {
            // ✅ Show success briefly, then go next level
            h3.innerText = "✅ Correct! Next level...";
            setTimeout(levelUp, 1200);
        }
    } else {
        h3.innerText = "❌ Game Over! Press any key to restart";
        gameOver();
    }
}

function gameOver() {
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}

function btnpress() {
    btnFlash(this);
    let userColor = this.getAttribute("id");
    userSeq.push(userColor);
    checkAns();
}

let allBtn = document.querySelectorAll(".btn");
for (let btnAdd of allBtn) {
    btnAdd.addEventListener("click", btnpress);
}