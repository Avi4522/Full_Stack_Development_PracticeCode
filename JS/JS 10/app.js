let btn = document.querySelectorAll('button');
// console.dir(btn);

for(btns of btn) {
    // btns.onclick = sayhello;
    //onmouseenter
    // btns.onmouseenter = function () {
    //     console.log("Button was automatically clicked");
    // }

    // btns.addEventListener("click" , sayhello);
    // btns.addEventListener("click" , sayName);
    btns.addEventListener("dblclick" , function () {
        alert("You double clicked me");
    });
}

// btn.onclick = function () {
//     console.log("button was clicked");
// };

function sayhello () {
    alert("button was clicked");
}

function sayName () {
    alert("Avi Beladiya");
}

// btn.onclick = sayhello;


let box = document.querySelector(".box");
box.addEventListener("mouseenter" , function() {
    console.log("mouse enterd in div");
});

