const mongoose = require('mongoose');

const connectDB= async ()=>{
    try{
        const connect= await mongoose.connect(process.env.MONGODB_URI)
        console.log('MongoDB connect')
    }catch(err){
        console.error(`${err.message}`);

    }
}
module.exports=connectDB;