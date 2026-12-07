// dice roll
// function diceRoll()
// {
//     let random = Math.floor(Math.random()*6)+1;
//     console.log(random);
// }

// diceRoll();
// diceRoll();


//fun with argument
// function printInfo(name , age , strIDno)
// {
//     console.log(name , age , strIDno);
// }
// printInfo("Avi",19,"25Dce007");

// function sum(a,b)
// {
//     console.log(a+b);
// }
// sum(9,5);

//avg of 3 number
// function avgOf3Num(a,b,c)
// {
//     console.log((a+b+c)/3);
// }
// avgOf3Num(3,6,4);

//print multiplication table
// function mulTable(a)
// {
//     for(let i=1; i<=10; i++)
//     {
//         console.log(a , "X" ,i ,"=" ,i*a);
//     }
// }

// mulTable(5);


//with return keyword
// function getsum(n)
// {
//     let sum=0;
//     for(let i=1; i<=n; i++)
//     {
//         sum+=i;
//     }
//     return sum;
// }

// console.log(getsum(6));

//concatinate string with an array
// let str = ["Hello","I","am","from","surat"];
// function concat(str)
// {
//     let result ="";
//     for(let i=0; i<str.length; i++)
//     {
//         result += str[i];
//     }
//     return result;
// }


//higher order func
// function multipleGreet(func , count) {
//     for(let i=1; i<=count; i++) {
//         func();
//     }
// }


// let greet = function() {
//     console.log("Hello");
// }

// multipleGreet(greet , 3);


//q1
// let arr = [1,2,3,4,5,6,7,8,9];
// let num = 5;

// function getElement(arr , num) {
//     for(let i=0; i<arr.length; i++)
//     {
//         if(arr[i] > num)
//             console.log(arr[i]);
//     }
// }

// getElement(arr,num);


//q2
// let str = "abcdabcdefgggh";

// function getUnique(str) {
//     let ans = "";
//     for(let i=0; i<str.length; i++) {
//         let char = str[i];
//         if(ans.indexOf(char) == -1) {
//             ans += char;
//         }

//     }

//     return ans;
// }

// getUnique(str);


//q3
let country = ["Australia", "Germany", "United States of America"];

function longestName(country) {
    let ansIdx = 0;
    for(let i=0; i<country.length; i++) {
        let anslen = country[ansIdx].length;
        let currlen = country[i].length;
        if(currlen > anslen) {
            ansIdx = i;
        }
    }

    return country[ansIdx];
}

longestName(country);


