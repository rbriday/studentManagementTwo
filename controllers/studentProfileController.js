const Profile = require("../models/studentProfileSchema");

// Student Profile Created Controller
let studentProfileController = async(req, res)=>{
    let {studentId,firstName,lastName,fatherName,matherName,currentClass,currentRoll,currentSection,dob,phoneNumber,gender} = req.body;

    try {
        let existingStudent = await Profile.findOne({currentClass : currentClass , currentRoll: currentRoll});
    if(existingStudent){
        return res.status(400).json({
            success : false,
            message : "This roll number alreday exist in this class"
        })
    }

    let firstThreeLatter = firstName.slice(0, 3);
    let randomNumber = Date.now().toString().slice(-5);
    let stuId = firstThreeLatter + randomNumber;

    let profile = new Profile({
        studentId : stuId,
        firstName : firstName,
        lastName : lastName,
        fatherName : fatherName,
        matherName : matherName,
        currentClass : currentClass,
        currentRoll : currentRoll,
        currentSection : currentSection,
        dob : dob,
        phoneNumber : phoneNumber,
        gender : gender

    })
    profile.save();
    res.status(201).json({
        success : true,
        message : "Student Profile Created",
        data : profile
    })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success : false,
            message : "Server Error"
        })
    }
}

// Get All Student Profile

let getProfileController = async(req, res)=>{
   try {
    let getProfile = await Profile.find({})
   res.status(200).json({
    success : true,
    message : "Get Profile",
    data : getProfile
   })
   } catch (error) {
        console.log(error)
        res.status(500).json({
            success : false,
            message : "Server Error"
        })
   }
}

// Get Single Profile
let getSingleProfileController = async(req, res)=>{
    let { id } = req.params;
   try {
     let data = await Profile.findOne({ _id : id});
    res.status(200).json({
        success : true,
        message : `${data.firstName} Profile`,
        data : data
    })
   } catch (error) {
        console.log(error)
        res.status(500).json({
            success : false,
            message : "Server Error"
        })
   }
}

//Update Profile 
let updateProfileController = async(req, res)=>{
        let { id } = req.params;

        try {
            let data = await Profile.findByIdAndUpdate({_id : id}, req.body, {new : true});
            res.status(200).json({
                success : true,
                message : `${data.firstName} Update Profile`,
                data : data
            })
        } catch (error) {
            console.log(error)
            res.status(500).json({
                success : false,
                message : "Server Error"
            })
        }
}

module.exports = {studentProfileController, getProfileController, getSingleProfileController,updateProfileController}