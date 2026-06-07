const mongoose = require('mongoose');
const url = process.env.URL;

mongoose.connect(url);

const con = mongoose.connection;

con.on('open',(err)=>{
    if(err){
        console.log("Database error");        
    }

    console.log("Database connected Successfully");
    
})