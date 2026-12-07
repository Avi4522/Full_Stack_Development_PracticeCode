const express = require("express");
const app = express();
const path = require("path");
const { v4 : uuidv4 } = require("uuid");
const methodOverride = require("method-override");


const port = 3000;

app.use(express.urlencoded({extended : true}));
app.use(methodOverride('_method'));

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));

let posts = [
    {
        id : uuidv4(),
        username : "Avi Beladiya",
        content : "I love coding!"
    },
    {
        id : uuidv4(),
        username : "For I for AI",
        content : "One of the best platform for learning!"
    },
    {
        id : uuidv4(),
        username : "Rahul Kumar",
        content : "I got my first internship!"
    }
];



app.use(express.static(path.join(__dirname , "public")));
 
app.get("/posts" , (req,res)=>{
    res.render("index.ejs" , {posts});
});

app.get("/posts/new" , (req,res)=>{
    res.render("new.ejs");
});

app.post("/posts" , (req,res)=>{
    let {username , content} = req.body;
    let id = uuidv4();
    posts.push({id, username , content}); 
    // res.send("post req working");
    res.redirect("/posts");
});

app.patch("/posts/:id" , (req,res)=>{
    let {id} = req.params;
    // console.log(id);
    let {content} = req.body;
    // console.log(newContent);
    let post = posts.find((p) => {id === p.id});
    post.content = content;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id" , (req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs" , {post});
});

app.get("/posts/:id/edit" , (req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs" , {post});
});

app.delete("/posts/:id" ,(req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});

app.listen(port , ()=> {
    console.log("listening to port 3000");
});