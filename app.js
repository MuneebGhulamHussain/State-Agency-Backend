import express from "express";
import authRouter from "./Routes/auth.route.js";
import dotenv from "dotenv";

dotenv.config();
const app= express();


app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.use("/api/auth",authRouter);



app.get("/",(req,res)=>{
    res.send("Hello World");
})





const PORT=process.env.PORT || 3000;
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})