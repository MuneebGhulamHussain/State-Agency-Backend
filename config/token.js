import jwt from "jsonwebtoken";


export const createToken=(payload)=>{
    try {
        console.log(payload,"payload")
        const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"7d"});
        return token;
    } catch (error) {
        throw new Error("Error creating token");
    }
}