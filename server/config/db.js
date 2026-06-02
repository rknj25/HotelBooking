import mongoose from "mongoose";

const dbConnect=async()=>{
    try{
        mongoose.connect(process.env.MONGO_URI)
        console.log("database connected...");
        
    }
    catch{
        console.log("database not connected..");
        
    }
}

export default dbConnect;