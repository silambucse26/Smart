import mongoose from "mongoose";

export const connectDB = async () => {
     await mongoose.connect('mongodb+srv://silambarasancse8:sambru143@mart.1ic8z.mongodb.net/SMART').then(()=>console.log("DB connected"));
}