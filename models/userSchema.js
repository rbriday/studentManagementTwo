const mongoose = require('mongoose');
const {Schema} = mongoose;

let userSchema = new Schema({
    username : {
        type : String,
        required : [true, "Username Required"]
    },
    email : {
        type : String,
        required : [true, "Email Required"]
    },
    password : {
        type: String,
        required : [true, "Password Required"]
    },
   role: {
        type: String,
        enum: ['admin', 'teacher', 'student'],
    },
    isLogin:{
        type: Boolean,
        default : false,
    }
})

module.exports = mongoose.model("User", userSchema)