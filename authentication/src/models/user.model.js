import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please provide a username"],
        unique: [true, "username must be unique"],
    },
    email: {
        type: String,
        required: [true, "Please provide an email"],
        unique: [true, "email must be unique"],
    },
    password: {
        type: String,
        required: [true, "Please provide a password"],
    }
})


const userModel = mongoose.model("User", userSchema);

export default userModel;