const express = require("express");
const app = express();

// console.dir(app);

let port = 3000;

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
});


app.get("/" , (req , res)=> {
    res.send("Hello i am root");
});

app.get("/:username/:id" , (req , res) => {
    let {username , id} = req.params;
    // console.log(req.params);
    let str = `<h1>welcome to the page of @${username}.</h1>`;
    res.send(str);
}); 

app.get("/search" , (req , res)=> {
    let {q , page} = req.query;
    console.log(req.query);
    res.send(`search result for query : ${q}`);
});



// app.get("/apple" , (req , res)=> {
//     res.send("you contacted /apple path");
// });

// app.get("/search" , (req , res)=> {
//     res.send("you contacted /search path");
// });

// app.get("/{*any}" , (req , res)=> {
//     res.send("This path does not exist");
// });

// app.use((req,res)=>{
//     // console.log(req);
//     console.log("request received");
//     // res.send({
//     //     name: "Avi",
//     //     age : 18,
//     //     location: "India"
//     // });
//     res.send("<h1>Hello Express!</h1>");    
// });