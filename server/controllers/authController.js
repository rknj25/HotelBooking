import User from "../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn:"30d"
    });
};



export const registerUser=async(req,res)=>{
try{
    const {name,email,password,role}=req.body;

    const extUser=await User.findOne({email})
    if(extUser)
    {
        return res.json({message:"User already exists"});
        console.log("user already exits..");   
    }

    const hashpass=await bcrypt.hash(password,10);

    const user=await User.create({
        name,
        email,
        password:hashpass,
        role,
    })
    return res.json({message:"User added successfully",
        token:generateToken(user._id)
    })

}
catch(error){
     res.status(500).json({
            message: error.message,
        });
}
};

export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;

        const user=await User.findOne({email})
        if(!user){
            return res.json({message:"email not found"});
            // console.log("email not found");
        }
        const ps=await bcrypt.compare(password,user.password)
        if(!ps){
            return res.json({message:"invalid password"});
            // console.log("invalid password");
            
        }
        return res.json({message:"Login successfully",
                   token:generateToken(user._id)
        })

    }
    catch(error){
     res.status(500).json({
            message: error.message,
        });
}

}

export const getProfile=async(req,res)=>{
    try{
        res.json({message:"profile fetched successfully",user:req.user})
    }
    catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
}
