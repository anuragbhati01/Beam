import httpsStatus from "http-status";
import { generateToken } from "../utils/generateToken.js"
import User from "../models/User.model.js";
import bcrypt from "bcrypt";

export const register = async (req , res) => {
    const { name, username, password } = req.body;

    try {

        if(!name || !password || !username){
            return res.status(httpsStatus.BAD_REQUEST).json({message : "All fields are required!"});
        }

        if(password.length < 6){
            return res.status(httpsStatus.BAD_REQUEST).json({message : "password length must be greater than 6"});
        }


        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(httpsStatus.FOUND).json({message : "User already exists"});
        }

        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            username,
            password : hashedPassword
        });

        if(newUser){
            const savedUser = await newUser.save();
            generateToken(savedUser._id, res);

            res.status(201).json({
                message : "Registration Successfull",
                user : {
                    id : savedUser._id,
                    name : savedUser.name,
                    username : savedUser.username
                }
            });
        }
        else{
            res.status(400).json({message : "Invalid user data"});
        }
    } catch (error) {
        console.log("Error in register controller : ", error);
        res.status(500).json({message : "Server error", error : error.message});
    }
}


export const login = async (req, res) => {
    const {username, password} = req.body;

    if(!username || !password){
        return res.status(400).json({message : "All fields are required"});
    }

    try {
        const user = await User.findOne({username});

        if(!user) return res.status(400).json({message : "Invalid credentials"});

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(!isPasswordCorrect){
            return res.status(400).json({message : "Invalid credentials"});
        }

        generateToken(user._id, res);

        res.status(200).json({
            _id : user._id,
            name : user.name,
            username : user.username,
        });
    } catch (error) {
        console.error("Error in login controller : ", error);
        res.status(500).json({message : "Internal server error"});
    }
}

export const logout = (_, res) => {
    res.cookie("jwt", "", {maxAge : 0});
    res.status(200).json({message : "Logged out successfully"});
}