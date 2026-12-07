// for(let i = 0; i<5; i++)
// {
//     console.log(i);
// }



// even and odd
// let n = prompt("Enter the number");
// console.log("num is",n);
// for(let i=1; i<=n; i++)
// {
//     if(i%2==0)
//     {
//         console.log(i,"number is even");
//     }
//     else
//         console.log(i,"number is odd");
// }

// multiplication table
// let n = prompt("Enter the number that you want multiplication table:");
// console.log("num is",n);
// for(let i=1; i<=10; i++)
// {
//     console.log(n,"X",i,"=",n*i);
// }

// while
// let i=20;
// while(i>=0)
// {
//     console.log(i);
//     i--;
// }


// simple game using loop in js
// let favMovie = "Avatar";
// let guessMovie = prompt("Enter your movie:");
// while((favMovie!=guessMovie) && (guessMovie!="quit"))
// {
//     console.log("wrong");
//     guessMovie = prompt("Enter movie name again:");
// }

// while((favMovie==guessMovie)){
//     console.log("you were entered right and movie name is:",guessMovie);
//     console.log("Thank youuu....");
//     break;
// }

// while((guessMovie=="quit"))
// {
//     console.log("Quit the game:");
//     console.log("Thank youuu....");
//     break;
// }


// nested array with nested loop
// let heroes = [["ironman","thor","captain"],["superman","wonder women","flash"]];
// for(let i=0; i<heroes.length; i++){
//     for(let j=0; j<heroes[i].length; j++) {
//         console.log(`${j} . ${heroes[i][j]}`);
//     }
// }


// for of loop
// for(char of "apnacollege")
// {
//     console.log(char);
// }

// let fruits = ["mango","orange","banana","litchi","apple"];
// for(fruit of fruits)
// {
//     console.log(fruit);
// }

// let str = "avi beladiya";
// for(string of str)
// {
//     console.log(string);
// }

// nested for of loop
let heroes = [["ironman","thor","captain"],["superman","wonder women","flash"]];
for(list of heroes)
{
    for(hero of list)
    {
        console.log(hero);
    }
}