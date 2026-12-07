let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click" , function() {
    let item = document.createElement("li");
    item.innerText = inp.value;
    ul.appendChild(item);


    let del = document.createElement("button");
    del.innerText = "delete";
    del.classList.add("delete");
    item.appendChild(del);

    inp.value = "";
});


ul.addEventListener("click" , function(event) {
    // console.dir(event.target.nodeName);
    if(event.target.nodeName == "BUTTON") 
    {
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
});


// let delbtns = document.querySelectorALL(".delete");
// for(delbtn of delbtns) {
//     delbtn.addEventListener("click" , function() {
//         let par = this.parentElement;
//         console.log(par);
//         par.remove();
//     });
// }