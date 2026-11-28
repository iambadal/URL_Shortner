import { listAnalyticsForUrl } from "../repositories/analysisRepository.js";
import {
    findUrlForUser,
    listUrlsForUser,
} from "../repositories/urlRepository.js";

export const getMyUrls = async(req,res)=>{
    try {
        const {_id} = req.user;

        const urls = await listUrlsForUser(_id);
       return res.status(200).json({
            message : "here is you're urls",
            urls : urls,
            total: urls.length
        })
    } catch (error) {
        console.error("Error from analysis:", error);
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}


export const urlAnalysis = async(req,res)=>{
    try {
        const {id} = req.params;

        if(!id) return res.status(400).json({message : "ID not fond"});

        const url = await findUrlForUser(id, req.user._id);
        if (!url) {
            return res.status(404).json({ message: "URL not found" });
        }

        const analytics = await listAnalyticsForUrl(id);
        res.status(200).json({
            mesage : "here is your analysis",
            url : url,
            analytics: analytics
        })
    } catch (error) {
        console.error("Error from url analysis:", error);
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}
