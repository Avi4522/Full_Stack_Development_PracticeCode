let inp = document.querySelector("input");

// inp.addEventListener("keydown" , function() {
//     console.log("key was pressed");
// });

inp.addEventListener("keyup" , function(event) {
    console.log(event.code);
    if(event.code == "ArrowUp") {
        console.log("Character moves up");
    }
    else if(event.code == "ArrowDown") {
        console.log("Character moves down");
    }
    else if(event.code == "ArrowRight") {
        console.log("Character moves right");
    }
    else if(event.code == "ArrowLeft") {
        console.log("Character moves left");
    }
    // console.log(event.key);
    // console.log("key was released");
});