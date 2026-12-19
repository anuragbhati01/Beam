import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {createServer} from "node:http";
import { connectToSocket } from "./controllers/socketManager.js";
import { connectDB } from "./config/db.js";
import authRoutes from './routes/auth.route.js';
import { ENV } from "./utils/env.js";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

const PORT = ENV.PORT || 3000;

app.use(cors());
app.use(cookieParser());
app.use(express.json({limit : "40kb"}));
app.use(express.urlencoded({limit : "40kb"}));

app.use("/api/auth", authRoutes);

server.listen(PORT, () => {
    console.log("app is listening......");
    console.log(PORT);
    connectDB();
})