const express = require('express');
const app = express();
require('dotenv').config();
const port = process.env.PORT

const seedAdminUser = require('./util/seedAdmin');
if (process.env.NODE_ENV !== 'production') {
  seedAdminUser();
}

app.listen(port,(err)=>{
    if(err){
        console.log("Server Error....");        
    }

    console.log(`Server is running successfully Port ${port}`);

});

require('./model/config');
app.use("/uploads", express.static("uploads"));
const cors = require('cors');
const bodyparser = require('body-parser');
const router = require('./router/appRouter');

app.use(cors())
app.use(bodyparser.json());
app.use('/api',router);