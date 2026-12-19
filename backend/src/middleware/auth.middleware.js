import jwt from "jsonwebtoken";
import User from '../models/User.model.js';
import { ENV } from "../utils/env.js";

export const protectedRoute = async (req, res, next) => {

    try {
        const token = req.cookies.jwt;
        if(!token){
            return res.status(401).json({ message : "Unathorized - Token not provided"});
        }

        const decoded = jwt.verify(token, ENV.JWT_SECRET);
        if(!decoded) return res.status(401).json({message : "Unauthorized - Invalid token"});

        const user = await User.findById(decoded.userId).select("-password");
        if(!user) return res.status(404).json("User not found");

        req.user = user;

        next();
    } catch (error) {
        console.error("Error in protectedRoute middleware", error);
        res.status(501).json({message : "Internal server error"});
    }
}