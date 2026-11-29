import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const options = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/"
};
function session(res, user, status = 200) {
    const token = jwt.sign({}, process.env.JWT_SECRET, {
        subject: String(user._id),
        expiresIn: "1d",
        algorithm: "HS256"
    });
    res.cookie("folio_session", token, { ...options, maxAge: 86400000 });
    res.status(status).json({ name: user.name, email: user.email });
}
export async function register(req, res) {
    const { name, email, password } = req.body;
    if (
        typeof name !== "string" ||
        !name.trim() ||
        name.length > 80 ||
        typeof email !== "string" ||
        !/^\S+@\S+\.\S+$/.test(email) ||
        typeof password !== "string" ||
        password.length < 8 ||
        Buffer.byteLength(password) > 72
    )
        return res
            .status(400)
            .json({
                message:
                    "Enter a valid name, email and password of at least 8 characters (72 bytes maximum)."
            });
    const user = await User.create({
        name,
        email: email.trim().toLowerCase(),
        password: await bcrypt.hash(password, 12)
    });
    session(res, user, 201);
}
export async function login(req, res) {
    const { email, password } = req.body;
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        Buffer.byteLength(password) > 72
    )
        return res.status(400).json({ message: "Invalid credentials" });
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password)))
        return res.status(401).json({ message: "Invalid email or password" });
    session(res, user);
}
export function logout(req, res) {
    res.clearCookie("folio_session", options).json({ message: "Signed out" });
}
export function me(req, res) {
    res.json({ name: req.user.name, email: req.user.email });
}
