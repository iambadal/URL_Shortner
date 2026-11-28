import jwt from 'jsonwebtoken';
import redisClient from '../config/redis.js';
import { findUserById } from "../repositories/userRepository.js";

export const authmiddleWare = async (req,res,next)=>{
    try {
        const { token } = req.cookies;
        if(!token){
            return res.status(403).json({
                message : "token not fount"
            })
        }
        let payload;
        try {
            payload = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            if (!(error instanceof jwt.JsonWebTokenError)) {
                throw error;
            }
            return res.status(401).json({
                message : "Can't Authenticate"
            });
        }
        

        // check token is blac listed or not 

        const blockedToken = await redisClient.get(
            `blockList:${token}`
        );

        
        if(blockedToken){
            return res.status(401).json({
                message : "Please Login Again"
            })
        }
        const userId = payload._id;
        if(!userId){
            return res.status(404).json({
                message : "userid not found"
            })
        }
        const user = await findUserById(userId);
        if(!user) return res.status(404).json({message : "user not found"});

        req.user = user;
        req.token = token;
        req.payload = payload;
        next();
        
    } catch (error) {
        console.error("Authentication dependency failed:", error);
        return res.status(500).json({
            message : "Authentication service unavailable"
        })
    }
}