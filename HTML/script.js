let btn = document.querySelector("#btn");

btn.addEventListener("click" , function() {
    document.body.classList.toggle("dark");
});

const nm = document.querySelector("#name");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const error = document.querySelector("#error");
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if(nm.value.length <=2) {
        document.querySelector("#hide").style.display = "inline";
    }
    else {
        document.querySelector("#hide").style.display = "none";
    }zz

});