const mongoose=require("mongoose");

async function connectDB(){

  await mongoose.connect("mongodb+srv://RayanSharma:EagxXguxD3tLz7-@cluster0.hrdlmqk.mongodb.net/project-1")
  console.log("connected to DB")
}

module.exports=connectDB;