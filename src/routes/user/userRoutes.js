import express from "express";
import { register, login, logout } from "../../controllers/user/authControllers.js";
import { verifyUser } from "../../middlewares/user/authMiddlewares.js";

const router = express.Router();
router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);
router.get('/home', verifyUser)

export default router;

