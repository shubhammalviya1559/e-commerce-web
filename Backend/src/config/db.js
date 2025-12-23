const mongoose = require("mongoose");

function connectDB() {
  mongoose.connect("mongodb://localhost:27017/ecommerce")
  .then(()=>console.log("mongoDB connect"))
  .catch((err)=>console.log("connection failed:",err.message)); 
  
}

module.exports = connectDB;