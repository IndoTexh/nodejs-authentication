import express from 'express';
import dotenv from "dotenv";
import { connectDB } from './db/connectDB.js';
import authRoutes from "./routes/auth.routes.js";
import generalRoutes from "./routes/general.routes.js";
import nodemailer from "nodemailer";
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); // allows up to parse incoming requests with json payloads
app.use(cookieParser()); // allows up to parse incoming requests with cookie 

app.use("/", generalRoutes);
app.use("/api/auth", authRoutes); // register the routes


app.listen(5000, () => {
  connectDB();
  console.log("Server is running on port:", PORT);
});

