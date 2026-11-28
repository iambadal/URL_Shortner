import crypto from "node:crypto";

export const createId = () => crypto.randomBytes(12).toString("hex");
