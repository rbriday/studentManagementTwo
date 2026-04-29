const User = require("../models/userSchema");
const bcrypt = require('bcrypt');

let registrationController = async (req, res)=>{
    let { username , email, password } = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            success : false,
            message : "Please fill the all filed"
        })
    }else{
        try {
            let existingUser = await User.findOne(({email : email}))
        if(existingUser){
            return res.status(400).json({
                success : false,
                message : "Email already Exist"
            })
        }

        const hash = bcrypt.hashSync(password, 10);

        let createUser = new User({
            username : username,
            email : email,
            password : hash
        })
        createUser.save();
        res.status(201).json({
            success : true,
            message : "Registration Done",
            data : createUser
        })
        } catch (error) {
            console.log(error)
            res.status(500).json({
                success : false,
                message : "Server Error"
            })
        }
    }
}

let loginController = async(req, res)=>{
    let { email , password } = req.body;

    try {
        let existingUser = await User.findOne({email : email});
        if(existingUser.isLogin){
            return res.status(400).json({
                success : false,
                message : "Please Logout Another Device"
            })
        }
        if(!existingUser){
            return res.status(400).json({
                success : false,
                message : "Email not found"
            })
        }

        let pass = bcrypt.compareSync(password, existingUser.password);
        if(pass){
            existingUser.isLogin = true;
            existingUser.save();
            res.status(200).json({
                success : true,
                message : "Login Successfuly done"
            })

        }else{
            res.status(400).json({
                success : false,
                message : "Invalied Credential"
            })
        }
        
       
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success : false,
            message : "Server Error",
        })
    }
}

let logOutController = async (req, res)=>{
    let { id } = req.body;
   try {
     let existingUser = await User.findOne({_id : id});
    if(!existingUser){
        res.status(400).json({
            success: false,
            message : " ID not found"
        })
    }else{
        existingUser.isLogin = false;
        existingUser.save();
        res.status(200).json({
            success: true,
            message : "Logout Successfuly Done"
        })
    }
   } catch (error) {
    console.log(error)
    res.status(500).json({
        success : false,
        message : "Server Error"
    })
   }
}

module.exports = {registrationController,loginController, logOutController}