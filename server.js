import express from "express";
import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./config/db.js";
import userRoutes from "./Routes/userRoutes.js";

const app = express();
app.use(express.json());

connectDB();

app.use("/api", userRoutes);

app.listen(process.env.PORT, () => {
  console.log(`server is runing on PORT : ${process.env.PORT}`);
});
