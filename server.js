const express = require('express');
const app = express();
const mongoose = require('mongoose');
require('dotenv').config();
const userRoute = require('./routes/userRoute');

app.set('view engine','ejs');
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB is connected");
})
.catch(err=>{
    console.error("MongoDB connection error:", err);
});

app.use('/users',userRoute);

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})