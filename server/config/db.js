import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MONGO_URI:', process.env.MONGO_URI?.slice(0, 80)); // show the start only

    console.log("Connect to mongoDB succesfully");
  } catch (error) {
    console.log("Error occured while coonecting to MongoDB", error);
  }
};
export default connectDB;