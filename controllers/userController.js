import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export function createUser(req, res) {
    if(req.body.role == "admin"){
        if(req.user != null){
            if(req.user.role != "admin"){
                res.status(403).json({
                    massage : "you are not authorized to create an admin Account"
                })
                return
            }

        }else{
            res.status(403).json({
                massage : "you are not authorized to create an admin please login first"
            })
            return
        }
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10);

    const user = new User({
        email: req.body.email,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        password: hashedPassword,
        isBlocked: req.body.isBlocked,
        role: req.body.role,
    });

    user.save()
        .then(() => {
        res.json({ message: "User created successfully" });
        })
        .catch((err) => {
        res.status(500).json({ error: "Error creating user", details: err.message });
    });
}

export function loginUser(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    User.findOne({email : email}).then(
        (user)=>{
            if(user == null){
                res.status(404).json({error : "User not found"});
            }else{
                const isPasswordCorrect = bcrypt.compareSync(password, user.password);

                if(isPasswordCorrect){

                    const token = jwt.sign(
                        {
                            email : user.email,
                            firstName : user.firstName,
                            lastName : user.lastName,
                            role : user.role,
                            img : user.img
                        }
                        , "KGPMR-@2025"
                        
                    )


                    
                    res.json({
                        message : "Login successful",
                        token : token
                    })

                }
                else{
                    res.status(401).json({error : "Invalid password"});
                }
            }
        }
    )
}

export function isAdmin(req){
    if(req.user == null){
        return false
    }

    if(req.user.role != "admin"){
        return false
    }

    return true
}

