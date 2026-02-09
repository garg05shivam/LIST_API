import express from "express";
import dotenv from "dotenv";
import connectDB from "./conif/db.js";
const app=express();

dotenv.config();
connectDB();

app.use(express.json());

//BASE route
app.get("/", (req, res) => {
  res.send("User Management API is running");
});

export default app;