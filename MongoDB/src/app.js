const express = require('express');
const noteModel = require("./models/note.model");



const app = express();
app.use(express.json());

//CRUD
//POST/notes
//GET/notes
//DELETE/notes:index
//PATCH/notes:index

app.post("/notes" , async (req, res) => {

    const data = req.body;
    await noteModel.create({
        title : data.title,
        description : data.description,
    });

    res.status(201).json({
        massege: "Note Created",
    });

});


app.get("/notes" ,async (req , res)=>{
    const notes = await noteModel.find(); //find always return array
    // res.status(200).json({
    //     massege : "Note Fetched succesfully",
    //     notes : notes
    // })

        // const notes = await noteModel.findOne({
        //     title: "new_title"
        // }); //return object


        res.status(200).json({
        massege : "Note Fetched succesfully",
        notes : notes
    });
});


app.delete("/notes/:id" , async(req , res) =>{
    const id = req.params.id;

    await noteModel.findOneAndDelete({
        _id : id,
    })

    res.status(200).json({
    massege : "Note deleted succesfully",
    });
})

// find() => [{} , {}] or []
// findOne() => {} , null

app.patch("/notes/:id" , async(req , res) =>{
    const id = req.params.id;
    const description = req.body.description;

    await noteModel.findOneAndUpdate({_id : id} , {description : description})

    res.status(200).json({
    massege : "Note Updated succesfully",
    });
})


module.exports = app;