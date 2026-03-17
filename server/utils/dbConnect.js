import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    if (!ENV.DB_URL) {
      throw new Error("DB_URL is not defined in environment vairables");
    }

    const CONN = mongoose.connect(ENV.DB_URL);

    console.log("db connected successfully");
  } catch (error) {
    console.error("Error connecting to db", error);
  }
};
