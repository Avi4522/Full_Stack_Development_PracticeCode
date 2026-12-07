// //timer and intervals
// let im = setInterval(() => {
//     console.log("This message is displayed after 2 seconds");
// }, 1000);

// clearInterval(im);

let count = 10;

let int = setInterval(function(){
    if(count >= 1){
        count--;
        console.log(count);
    }
    else 
        clearInterval(int);

}, 1000);

