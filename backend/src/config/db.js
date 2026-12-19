import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDb connceted : ${conn.connection.host}`);
    }catch(error){
        console.error("Error connection to Mongo DB : ", error);
        process.exit(1);
    }
}

