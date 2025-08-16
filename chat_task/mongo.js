import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const MONGO_URI= process.env.MONGO_URI;

const connectMongo=async()=>{

    try{

        const connection = await mongoose.connect(MONGO_URI, {dbName:"task"});
        
            console.log("MongoDB Atlas connected successfully");
    
            const db = connection.connection.db;
    
            if (!db) {
                console.error("Database object is undefined");
                return;
        }
    }catch(err){
        console.error("Error connecting DB : ",err);
        process.exit(1);
    }
}

export default connectMongo;


