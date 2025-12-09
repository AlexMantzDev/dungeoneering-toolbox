import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_CONNECTION_STRING;

export default async function connectToMongo() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    throw new Error(`MongoDB connection error: ${error.message}`);
  }
}
