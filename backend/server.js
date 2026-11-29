import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import auth from "./routes/auth.js";
import books from "./routes/books.js";
const app = express();
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 || !process.env.MONGODB_URI)
    throw new Error("Configure MONGODB_URI and a JWT_SECRET of at least 32 characters");
app.use(express.json({ limit: "32kb" }));
app.use(cookieParser());
app.use((req, res, next) => {
    if (
        !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
        req.headers.origin &&
        req.headers.origin !== process.env.FRONTEND_URL
    )
        return res.status(403).json({ message: "Origin not allowed" });
    next();
});
app.use("/api/auth", auth);
app.use("/api/books", books);
app.use((err, req, res, next) => {
    if (err.code === 11000) return res.status(409).json({ message: "Email already registered" });
    if (["ValidationError", "CastError"].includes(err.name) || err.status === 400)
        return res.status(400).json({ message: "Invalid request" });
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
});
await mongoose.connect(process.env.MONGODB_URI);
app.listen(process.env.PORT || 5000, () => console.log("Folio API ready"));
