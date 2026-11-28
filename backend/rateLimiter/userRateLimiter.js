import redisClient from "../config/redis.js";

export const unauthenticatedRatelimiter = async(req,res,next)=>{
    try {
        const ip = req.ip;

        const key = `rate_limiter:ipAddress:${ip}`; 

        const limit = await redisClient.incr(key); 

        if(limit === 1){
            await redisClient.expire(key, 60);
        }
       else if(limit >5){
            const remainTime = Math.max(await redisClient.ttl(key), 1);
            res.set("Retry-After", String(remainTime));
             return res.status(429).json({
               message : `Too many requests. Try again in ${remainTime} seconds.`
            });
        }
        next();
    } catch (error) {
        console.log("Rate limiter error:", error.message);
        return next();
    }
}

export const authenticatedRatelimiter = async(req,res, next)=>{
    try {
        const {_id} = req.user;

        const key = `rate_limiter:userId:${_id}:${req.method}:${req.baseUrl}${req.path}`;

        const limit = await redisClient.incr(key); 

        if(limit === 1){
            await redisClient.expire(key, 60);
        }
       else if(limit > 30){
            const remainTime = Math.max(await redisClient.ttl(key), 1);
            res.set("Retry-After", String(remainTime));
             return res.status(429).json({
               message : `Too many requests. Try again in ${remainTime} seconds.`
            });
        }
        next();
    } catch (error) {
        console.log("Rate limiter error:", error.message);
       return next();
    }
}