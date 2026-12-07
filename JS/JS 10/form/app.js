let form = document.querySelector("form");

// form.addEventListener("submit" , function(event) {
//     event.preventDefault();
//     // alert("form submited");

//     let inp = document.querySelector("input");
//     console.log(inp.value);
//     console.dir(inp);
// });



// form.addEventListener("submit" , function(event) {
//     event.preventDefault();

//     // let user = document.querySelector("#user");
//     // let pass = document.querySelector("#pass");

//     let user = this.elements[0];  //form.elements[0]
//     let pass = this.elements[1];

//     console.log(user.value);
//     console.log(pass.value);
// });



//change event
form.addEventListener("submit" , function(event) {
    event.preventDefault();
});

let user = document.querySelector("#user");

user.addEventListener("change" , function() {
    console.log("change event");
    console.log("final value" , this.value);
});

user.addEventListener("input" , function() {
    console.log("input changed");
    console.log("final value" , this.value);
});