import crypto from "node:crypto";
import {
    createUrl,
    deleteUrlForUser,
    findUrlByCode,
    recordUrlClick,
} from "../repositories/urlRepository.js";
import { createId } from "../utils/ids.js";

const generateShortCode = function(){
    return crypto.randomBytes(4).toString('hex');
}

const isValidHttpUrl = (value) => {
    try {
        const u = new URL(value);
        return u.protocol === "http:" || u.protocol === "https:";
    } catch {
        return false;
    }
};

export const generate = async(req,res)=>{
    try {

        const {actualurl ,customurl } = req.body;
        const actualUrl = typeof actualurl === "string" ? actualurl.trim() : "";

        if (!actualUrl || !isValidHttpUrl(actualUrl)) {
            return res.status(400).json({ message: "Valid http/https URL do" });
        }
        if(req.user.plan === 'premium' && customurl){
             try {
                 const url = await createUrl({
                     id: createId(),
                     userId: req.user._id,
                    actualUrl,
                    shortCode: customurl,
                });
                return res.status(201).json({ message: "Url is created", url });
            } catch (err) {
                 if (err.code === "23505" && err.constraint === "urls_short_code_key") {
                    return res.status(409).json({ message: "Ye custom code already le liya gaya hai" });
                }
                throw err;
            }

        }
       for (let attempt = 0; attempt < 5; attempt++) {
            try {
                const url = await createUrl({
                    id: createId(),
                    userId: req.user._id,
                    actualUrl,
                    shortCode: generateShortCode(),
                });
                return res.status(201).json({ message: "Url is created", url });
            } catch (err) {
                if (err.code === "23505" && err.constraint === "urls_short_code_key") continue;
                throw err;
            }
        }
        return res.status(500).json({ message: "Short code generate nahi ho paya, dobara try karo" });
    } catch (error) {
        console.log("Error from newUrl", error.message);
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}

export const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    // Find URL
    const url = await findUrlByCode(shortCode);

    if (!url) {
      return res.status(404).json({
        message: "Invalid Short Code",
      });
    }

    // Check active
    if (!url.isActive) {
      return res.status(410).json({
        message: "This URL is inactive",
      });
    }


    if (
      url.expiredAt &&
      new Date(url.expiredAt) <= new Date()
    ) {
      return res.status(410).json({
        message: "This URL has expired",
      });
    }

    await recordUrlClick({
      urlId: url._id,
      userId: url.userId,
    });

    return res.redirect(url.actualUrl);

  } catch (error) {
    console.log(
      "Error from redirectUrl:",
      error.message
    );

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


export const deleteUrl = async(req,res)=>{
    try {
        const { id } = req.params;
        const deleted = await deleteUrlForUser(id, req.user._id);
        if (!deleted) {
            return res.status(404).json({
               message: "URL not found"
            });
        }
        return res.status(200).json({
            message : "Your url is deleted"
        })
    } catch (error) {
        console.log("Error from deleteUrl", error.message)
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}
