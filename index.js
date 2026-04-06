import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import productRouter from './routes/productRouter.js';
import userRouter from './routes/userRouter.js';
import jwt from 'jsonwebtoken';


const app = express();

app.use(bodyParser.json());

app.use(
    (req, res, next)=>{
        const tokenString = req.header("Authorization");
        if(tokenString != null){
            const token = tokenString.replace("Bearer ","");
            

            jwt.verify(token, "KGPMR-@2025",
                (err, decoded)=>{
                    if(decoded != null){

                        req.user = decoded;
                        next();
                    }else{
                        console.log("Invalid token");
                        res.status(403).json({
                            massage : "Invalid token"
                        })
                    }
                }
            )

        } else{
            next();
        } 
    
})

mongoose.connect("mongodb+srv://Admin:123@cluster0.myy3cwc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("Connected to database");
})
.catch(()=>{
    console.log("Error connecting to database");
})

//mongodb+srv://Admin:123%40cluster0.myy3cwc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0


;
app.use("/products", productRouter);
app.use("/users", userRouter);


app.listen(5000, ()=>{
    console.log("server is running on port 5000"); 
    }
);

