import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import redisClient from "../config/redis.js";
import {
    createUser,
    deleteUser,
    findUserByEmail,
    updateUser,
} from "../repositories/userRepository.js";
import { createId } from "../utils/ids.js";

export const signup = async(req,res)=>{
   try {

    
    const {name, email , password} = req.body;
    if (typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password) {
        return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const checkUser = await findUserByEmail(normalizedEmail);
    if(checkUser){
        return res.status(409).json({message : "User already Exist with this mail"});
    }
    const hashPassword = await bcrypt.hash(password,12);
    const user = await createUser({
        id: createId(),
        name,
        email: normalizedEmail,
        password: hashPassword,
    });
    const reply = {
        name : user.name,
        userId : user._id,
        email : user.email,
        plan : user.plan
    };

    const token = jwt.sign(
    {_id : user._id, email : user.email },
    process.env.JWT_SECRET,
    {expiresIn : process.env.JWT_EXPIRES_IN }
    );
    res.cookie('token',token,{
        httpOnly:true,
        secure: process.env.NODE_ENV === "production",
        path : '/'
    });
    
    return res.status(201).json({
        user : reply,
        message : "User Created SuccessFully",
       
    })

   } catch (err) {
    if (err.code === "23505" && err.constraint === "users_email_key") {
        return res.status(409).json({ message: "User already Exist with this mail" });
    }
    console.error("Error from signup:", err);
    return res.status(500).json({
        message: "Internal Server Error"
    });
}
};

export const login = async(req,res)=>{
   try {
      
    const {email , password} = req.body;
    const user = typeof email === "string" && typeof password === "string"
        ? await findUserByEmail(email)
        : null;
        if(!user){
        return res.status(401).json({message : "Invalid Credential"});
        }
          const reply = {
          name:user.name,
          userId:user._id,
          email:user.email,
          plan : user.plan
        }
    const hassPassword = await bcrypt.compare(password,user.password);
    if (!hassPassword) {
        return res.status(401).json({
            message: "Invalid Credential"
        });
    }
    const token = jwt.sign(
    {_id : user._id, email : user.email },
    process.env.JWT_SECRET,
    {expiresIn : process.env.JWT_EXPIRES_IN }
    );
    res.cookie('token',token,{
        httpOnly:true,
       secure: process.env.NODE_ENV === "production",
       path : '/'
    });
    
    return res.status(200).json({
        user : reply,
        message : "User Login SuccessFully",
      
    })
    
   } catch (err) {
      console.error("Error from login:", err);
      return res.status(500).json({
            message:"Internal Server Error"})
   }

       
};

export const logout = async(req,res)=>{
    try {
        
        const token = req.token ;
        const payload = req.payload;

        // Calculate remain time = expire time in payload  - current time;

        const currentTime = Math.floor(Date.now()/1000);
        const remainTime = payload.exp - currentTime;

        if(remainTime > 0){
            await redisClient.set(
                `blockList:${token}`,
                "blocked",
            {
                EX : remainTime
            }
        );
    }
        res.clearCookie("token", {
         httpOnly:true,
         secure: process.env.NODE_ENV === "production",
         path : '/'
        }
        );
       return  res.status(200).json({
            message :"Logges Out Successfully",
        })
    } catch (err) {
        console.error("Error from logout:", err);
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
};

export const profile = async (req,res)=>{
      try {
        const user = req.user; 
        
        
       const reply = {
          name:user.name,
          userId:user._id,
          email:user.email,
          plan : user.plan
        }
        res.status(200).json({
            message: "here is your profile",
            user : reply
        })
      } catch (error) {
        res.status(400).json({
            error : error.message,
        })
      }
};



export const deleteAcount = async(req,res)=>{
    try {
        const userId = req.user._id; 

        await deleteUser(userId);

        res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path : '/'
    });
    return res.status(200).json("User deleted Successfully");

    } catch (err) {
        console.error("Error from delete account:", err);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const update = async(req,res)=>{
    try {
        const {name , email } = req.body;
        if (name !== undefined && !name.trim()) {
            return res.status(400).json({ message: "Name cannot be empty" });
        }
        if (email !== undefined && !email.trim()) {
            return res.status(400).json({ message: "Email cannot be empty" });
        }

        const user = await updateUser(req.user._id, { name, email });

        if(!user) {
            return res.status(404).json({
                message : "Something went wrong"
            })
        }
        const reply = {
          name:user.name,
          userId:user._id,
          email:user.email,
          plan : user.plan
        }
        return res.status(200).json({
            message : "User update Successfully",
            user    : reply
        })
    } catch (error) {
        if (error.code === "23505" && error.constraint === "users_email_key") {
            return res.status(409).json({ message: "Email is already in use" });
        }
        console.error("Error from profile update:", error);
        return res.status(500).json({
            message : "Internal Server Error",

        })
    }
}