const mongoose = require("mongoose");
const config = require("../config/config");


const connectDB = async ()=>{
    await mongoose.connect(config.DATABASE_URL)
    console.log('Database connected successfully');
}
module.exports = connectDB;