import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./utils/dbConnect.js";
import { ENV } from "./utils/env.js";

dotenv.config();

const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Examnotes AI running in backend!!" });
});

app.listen(ENV.PORT, () => {
  console.log(`server running on port ${ENV.PORT}`);
  connectDB();
});
