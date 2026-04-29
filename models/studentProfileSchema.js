const mongoose = require('mongoose');
const { Schema } = mongoose;


let studentProfileSchema = new Schema ({
        studentId : {
            type: String,
            required : true,
            unique : true,
        },
        firstName : {
            type: String,
            required : true,
        },
        lastName : {
            type: String,
            required : true
        },
        fatherName : {
            type : String,
            required : true
        },
        matherName : {
            type: String,
            required : true
        },
        currentClass : {
            type: String,
            required : true,
        },
        currentRoll: {
            type: String,
            required: true
        },
        currentSection : {
            type: String,
            requird : true
        },
        group: {
        type: String,
        enum: ["Science", "Commerce", "Arts"],
        },
        dob : {
            type : String,
            required : true
        },
        gender: {
            type: String,
            enum: ["Male", "Female", "Other"],
            required : true
        },
       phoneNumber :  {
            type: String,
            required : true
        },
        bloodGroup : {
            type : String,
        },
        address : {
            type : String,
        }
});

module.exports = mongoose.model("StudentProfile", studentProfileSchema)