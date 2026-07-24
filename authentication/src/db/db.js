const mongoose=require('mongoose');

async function connectDB(){
  try{
      await mongoose.connect(process.env.MONGO_URI)
      console.log("Databadr connected succesfully")
  }
 catch(err){
  console.error("Db connection error!",err);
}}

module.exports=connectDB;