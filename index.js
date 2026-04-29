require("node:dns/promises").setServers(["1.1.1.1","8.8.8.8"]);
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const dbConnection = require("./config/dbConfig");
const { registrationController, loginController, logOutController } = require("./controllers/authController");
const {studentProfileController,getProfileController, getSingleProfileController, updateProfileController} = require("./controllers/studentProfileController");
const app = express();


// MiddleWare 
app.use(express.json());

// Database Connected 
dbConnection()

// Auth Routes
app.post("/registration", registrationController);
app.post("/login", loginController);
app.post("/logout", logOutController);

// Students profile routes
app.post("/profile", studentProfileController);
app.post("/update/:id", updateProfileController)

app.get("/getprofile", getProfileController);
app.get("/getsingleprofile/:id", getSingleProfileController)


app.listen(8000, ()=>{
    console.log("Server Is Running")
})