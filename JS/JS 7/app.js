// const student = {
//     age: 18,
//     eng: 90,
//     phy: 91,
//     chem: 85,
//     getavg() {
//         let avg = (this.chem + this.eng + this.phy)/3;
//         console.log(avg);
//     }
// }

//try & catch
// console.log("Hello");
// console.log("My name is avi");
// console.log("my age is");
// try {
//     console.log(a);
// } catch(err) {
//     console.log("caught an error... a is not define");
//     console.log(err);
// }

// // console.log(a);
// console.log("I am from surat");
// console.log("Thank youu..");


//arrow function
// const sum = (a,b) => {
//     console.log(a+b);
// };

// const cube = (n) => {
//     return n*n*n;
// }

// const pow = (a,b) => {
//     return a**b;
// }

//implicit arrow fun
// const mul = (a,b) => (a*b);
// const mul = (a,b) => a*b;


//setTimeout
// console.log("Hello");

// setTimeout( () => {
//     console.log("Avi Beladiya")
// } , 2000);

// console.log("Welcome to");


//setinterval
// const id = setInterval(() => {
//     console.log("Avi beladiya");    
// } , 2000);

// console.log(id);


//q2
// const print = setInterval( () => {
//     console.log("Hello world");
// } , 2000)

// setTimeout (() => {
//     clearInterval(print);
// } , 10000);


// const student = {
//     name : "Avi",
//     age: 18,
//     cgpa: 8.0,
// };

// for(let key in student) {
//     console.log(key , student[key]);
// }

let arr = [250,645,300,900,50];

for(let i = 0; i < arr.length; i++) {
    arr[i] = arr[i] - (arr[i]*10)/100;
    console.log(arr[i]);
}
console.log(arr);