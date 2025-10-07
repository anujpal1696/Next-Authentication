import mongoose from "mongoose";

export async function connect(){
    try {
        await mongoose.connect(process.env.MONGODB_URI!)
        const connection = mongoose.connection
        connection.on('connected', ()=>{
            console.log("MongoDB connected successfully");
            
        }) 
        connection.on('error',(err)=>{
            console.log("MongoDB connection error make sure that DB is up and running: ", err);
            process.exit()
        })
    } catch (error) {
        console.log("Something went wrong while connecting to DB");
        console.log(error);
        
    }
}