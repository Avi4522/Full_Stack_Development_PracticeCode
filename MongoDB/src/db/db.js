const mongoose = require('mongoose');


async function connectDB() {
    await mongoose.connect("mongodb+srv://backend:Avi%404522@backend.mhz6czb.mongodb.net/hally");

    console.log("connect DB")
}

module.exports = connectDB;