import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MOGNODB_URI}`);
    console.log("🔰 DB Connected Success")
  } catch (error) {
    console.log(`Error Not Connected DB ${error}`);
    process.exit(1)
  }
};

export default connectDB;
