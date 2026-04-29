const mongoose = require('mongoose');

let dbConnection = ()=>{
    mongoose.connect(process.env.DATABASE_URL).then(()=>{
        console.log("Database Connected");
    })
}


module.exports = dbConnection;