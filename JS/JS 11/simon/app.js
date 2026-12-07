let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "green", "blue"];
let h3 = document.querySelector("h3");

let started = false;
let level = 0;

document.addEventListener("keypress", function() {
    if(started == false) {
        console.log("game started");
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 300);
}

function userFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 300);
}

function levelUp() {
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randInd = Math.floor(Math.random() * 4);
    let randColor = btns[randInd];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    setTimeout(() => btnFlash(randBtn), 500);
}

function checkAns() {
    let idx = userSeq.length - 1;

    if(gameSeq[idx] === userSeq[idx]) {
        console.log("same value");
        if(userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h3.innerHTML = `game over! Your score was <b>${level}</b> <br> press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        } , 200);
        started = false;
        level = 0;
        gameSeq = [];
        userSeq = [];
    }
}

function btnpress() {
    let btn = this;
    btnFlash(this);

    let userColor = btn.getAttribute("id");
    console.log(userColor);
    userSeq.push(userColor);
    checkAns();
}

let allBtn = document.querySelectorAll(".btn");
for(btnAdd of allBtn) {
    btnAdd.addEventListener("click", btnpress);
}