import { Router } from "express";
import { register, login, logout, me } from "../controllers/auth.js";
import { auth, wrap } from "../middleware/auth.js";
const router = Router();
router.post("/register", wrap(register));
router.post("/login", wrap(login));
router.post("/logout", logout);
router.get("/me", auth, me);
export default router;
