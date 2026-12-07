// let h1 = document.querySelector("h1");

// function changeColor(color , sec) {
//     return new Promise((resolve , reject)=>{
//         setTimeout(()=>{
//         h1.style.color = color;
//         resolve("color changed");
//         } , sec);
//     });
// }


// //call back hell
// changeColor("red" , 1000)
// .then(()=>{
//     console.log("red color was completed");
//     return changeColor("blue" , 1000);
// })
// .then(()=>{
//     console.log("blue color was completed");
// });



//callback nesting
// changeColor("red" , 1000 , ()=>{
//     changeColor("orange",1000,()=>{
//         changeColor("green",1000);
//     });
// });
// changeColor("yellow" , 2000);
// changeColor("green" , 3000);








//without promise object

// function dataBase (data , success , failure) {
//     let interSpeed = Math.floor(Math.random() * 10) + 1;
//     if(interSpeed > 4) {
//         success();
//     }else {
//         failure();
//     }
// }

// dataBase("Avi Beladiya" , ()=>{
//     console.log("success your data was saved");
//     dataBase("Niti Mnagukiya" , ()=>{
//         console.log("success2 your data was saved");
//         dataBase("Beladiya",()=>{
//             console.log("success3 your data was saved");
//         },()=>{
//             console.log("weak connection your data was not saved");
//         });
//     }, ()=>{
//         console.log("Failure2: your data was not saved")
//     });
// }, ()=> {
//     console.log("weak connection you data was not saved");
// });


// function dataBase (data) {
//     return new Promise((resolve , reject)=>{
//         let interSpeed = Math.floor(Math.random() * 10) + 1;
//         if(interSpeed > 4) {
//             resolve("Success data was saved");
//         }else {
//             reject("weak connection");
//         }
//     });
// }


// let req = dataBase("Avi Beladiya");  // req = promise object
// req.then(()=>{
//     console.log("promise was resolved");
//     console.log(req);
// })
// .catch(()=>{
//     console.log("promise was rejected");
//     console.log(req);
// });


//promise chaining
// let req = dataBase("Avi Beladiya");  
// req.then((result)=>{
//     console.log("promise was resolved");
//     console.log(result);
//     return dataBase("Hello world");
// })
// .then((result)=>{
//     console.log("Promise2 was resolved");
//     console.log(result);
//     return dataBase("Jaysukhbhai");
// })
// .then((result)=>{
//     console.log("promise3 was resolved");
//     console.log(result);
// })
// .catch((error)=>{
//     console.log("promise was rejected");
//     console.log(error);
// });






//async function
// async function greet() {
//     // throw "some random error";
//     return "hello";
// }