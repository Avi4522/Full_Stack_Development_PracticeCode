// let req = `{"fact":"An adult lion's roar can be heard up to five miles (eight kilometers) away.","length":75}`;

// let res = JSON.parse(req);

// console.log(res.fact); // Output: An adult lion's roar can be heard up to five miles (eight kilometers) away.

// let url = "https://catfact.ninja/fact";



// async function getFacts() {
//     try {
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);
//     } catch(err) {
//         console.log("error", err);
//     }
// }


// fetch(url)
// .then((res)=>{
//     console.log(res);
//     return res.json();
// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((ree)=>{
//     console.log("error" , err);
// });




// let btn = document.getElementById("btn");

// btn.addEventListener("click", async ()=>{
//     let res = await getFacts();
//     console.log(res);
//     let fact = document.getElementById("fact");
//     fact.innerText = res; 
// })



// let url = "https://catfact.ninja/fact";

// async function getFacts() {
//     try {
//         let res = await axios.get(url);
//         return res.data.fact;
//     } catch (e) {
//         console.log("Error" , e);
//         return "No fact found";
//     }
// }




// for random image
// let url = "https://dog.ceo/api/breeds/image/random";

// let btn2 = document.getElementById("btn2");

// btn2.addEventListener("click", async ()=>{
//     let res = await getImage();
//     console.log(res);
//     let imageContainer = document.getElementById("image-container");
//     imageContainer.innerHTML = `<img src="${res}" alt="Random Dog Image" />`;
// });



// async function getImage() {
//     try {
//         let res = await axios.get(url);
//         return res.data.message;
//     } catch (e) {
//         console.log("Error", e);
//         return "No image found";
//     }
// }



//sending header with api req
// let url = "https://icanhazdadjoke.com/";

// async function getJoke() {
//     try {
//         let config = {headers: {"Accept": "application/json"}};
//         let res = await axios.get(url, config);
//         console.log(res.data);
//     } catch (e) {
//         console.log("Error", e);
//     }
// }



//using query string
let url = "https://api.agify.io/?name=";

// let name = "michael";
let btn = document.querySelector("button");

btn.addEventListener("click" , async ()=> {
    let name = document.querySelector("input").value;
    console.log(name);
    let age = await getAge(name);
    console.log(age);
    let p = document.querySelector("p");
    p.innerText = `The predicted age for the name "${name}:" is ${age}.`;
});

async function getAge(name) {
    try {
        let res = await axios.get(url+name);
        return res.data.age;
    } catch (e) {
        console.log("Error", e);
    }
}