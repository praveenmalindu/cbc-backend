import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
        unique : true
    },

    firstName :{
        type : String,
        required : true
    },

    lastName :{
        type : String,
        required : true
    },

    password :{
        type : String,
        required : true
    },

    role :{
        type : String,
        required : true,
        default : "customer"
    },

    isBlocked : {
        type : Boolean,
        required : true,
        default : false
    },

    img :{
        type : String,
        required : false,
        default: "https://cdn-icons-png.flaticon.com/512/219/219970.png"

    }
})

const User = mongoose.model("user", userSchema);

export default User;