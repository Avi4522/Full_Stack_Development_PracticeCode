//server koo create karna
var express = require('express');

let app = express();
app.use(express.json());

const notes = [];
// title and description 
// POST /notes
app.post('/notes' , (req , res) => {
    notes.push(req.body);
    res.status(201).json({
        massege: "note create sucsesfully"
    });
});

app.get('/notes' , (req, res) => {
    res.status(200).json({
        notes : notes
    });
});
// after : dynamic data
//delete /notes/1
app.delete('/notes/:index' , (req , res) => {
    const index = req.params.index;
    delete notes[index];
    res.status(200).json({
        massege : "note delete sucsesfully"
    });
});

//for update
app.patch('/notes/:index' , (req , res) => {
    const index = req.params.index;
    const description = req.body.description

    notes[index].description = description
    res.status(200).json({
        massege : "note updated sucsesfully"
    });
});
  

module.exports = app;