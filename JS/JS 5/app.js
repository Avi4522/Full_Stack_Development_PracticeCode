// const student = {
//     name : "Avi",
//     age : 18,
//     marks : 99.9
// };

//thred post
// const post = {
//     username: "@avibeladiya",
//     content: "Hello 19",
//     likes: 300,
//     reposts: 25,
//     tags: "@aj_beladiya"
// };

//add/update
// const student = {
//     name: "Avi",
//     age: 18,
//     marks: 93.3,
//     city: "Surat"
// };

//object of objects
// const classinfo = {
//     avi: {
//         age: 18,
//         sub: "java"
//     },
//     niti: {
//         age: 18,
//         sub: "c++"
//     }
// };

//Array of object
// const classinfo = [
//     {
//         name: "avi",
//         age: 18,
//         city: "surat"
//     },
//     {
//         name: "niti",
//         age: 18,
//         city: "surat"
//     }
// ];

//for random integer
// Math.floor( Math.random()*10 + 1);
// Math.floor( Math.random()*10 ) + 1;

//generate random between 1 to 100
// Math.floor(Math.random()*100+1);

//1 to 5
// Math.floor(Math.random()*5)+1;

//21 to 25
// Math.floor(Math.random()*5)+21;


//game
let max = prompt("Enter the max number value:");
let random = Math.floor(Math.random()*max) + 1;
let guess = prompt("Guess the number");
while(true)
{
    if(guess == "quit")
    {
       console.log("user quit");
       break;
    }
    
    if(guess == random)
    {
        console.log("Congratulations.... you entered right",guess);
        break;
    } else if(guess > random)
    {
        guess = prompt("Please enter lower number");
    } else
    {
        guess = prompt("Please enter higher number");
    }
}

console.log("Thank you....");
console.log("your number is ",guess);