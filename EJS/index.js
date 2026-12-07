const express = require("express");
const app = express();
const path = require("path");

const port = 8080;

app.listen(port , ()=> {
    console.log(`Server is running on port ${port}`);
});

app.use(express.static("public"));
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "/views"));

app.get("/" , (req , res) => {
    res.render("home.ejs");
});

app.get("/hello" , (req,res)=>{
    res.send("Hello World");
});

app.get("/rolldice" , (req, res) => {
    let rollnum = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice.ejs" , {rollnum : rollnum});
});

//activity
app.get("/ig/:username" ,(req,res)=> {
    // const followers = ["avi" , "sachin" , "rohit" , "virat" , "dhoni"];
    // let {username} = req.params;
    let {username} = req.params;
    const instadata = require("./data.json");
    const data = instadata[username];
    console.log(data);
    res.render("instagram.ejs" , { data });
});