import bcrypt from "bcrypt"
import prisma from "../config/db.js";
import { createToken } from "../config/token.js";
// import prisma from "../config/db.js";
// import prisma from "../lib/prisma.js";

export const signupController = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: " fields are required" });
        }


        const isExist = await prisma.user.findUnique({
            where: {
                email: email,
            },
        });

        if (isExist) {
            return res.status(400).json({
                message: "user already Exist !",
                status: null,
            });
        }



        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.User.create({
            data: {
                username,
                email,
                password: hashPassword
            }
        });

        // console.log(newUser);
        res.status(201).json({ message: "User created successfully", user: newUser });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export const loginHandler = async (req, res) => {
    try {
        const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: "Email and password are required" });
            }

            const user=await prisma.User.findUnique({
                where:{
                    email:email
                }
            })
            if(!user){
                return res.status(400).json({ message: "Invalid email or password" });
            }


            const isMatch=await bcrypt.compare(password,user.password);
            console.log(isMatch)

            if(!isMatch){
                return res.status(400).json({ message: "Invalid email or password" });
            }
            console.log(user._id,"user id")
            const token = createToken( user._id );
            console.log(token)

            res.status(200).json({ message: "Login successful", user: user });
            // console.log(user)
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}