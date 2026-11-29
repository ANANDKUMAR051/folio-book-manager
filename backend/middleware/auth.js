import jwt from "jsonwebtoken";
import User from "../models/User.js";
export async function auth(req, res, next) {
    try {
        const payload = jwt.verify(req.cookies.folio_session, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
        req.user = await User.findById(payload.sub);
        if (!req.user) return res.status(401).json({ message: "Please sign in" });
        next();
    } catch {
        res.status(401).json({ message: "Please sign in" });
    }
}
export const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
