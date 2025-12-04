import mongoose from "mongoose";


 export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoo db is connected "); 
    } catch (error) {
        console.log("DB connection failed ", error.message);
    }
};

