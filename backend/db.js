const mongoose=require('mongoose');

async function connectDB(){
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Atlas connected sucessfully');
    
}
module.exports=connectDB;