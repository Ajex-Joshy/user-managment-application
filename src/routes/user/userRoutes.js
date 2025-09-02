import express from "express";
import { register, login, logout } from "../../controllers/user/authControllers.js";
import { verifyUser } from "../../middlewares/user/authMiddlewares.js";

const router = express.Router();
router.get('/login', (req, res) => {
    res.render("user/login", {title: "Login"})
})
router.get('/register', (req, res) => {
    res.render("user/register", {title: "register"})
})
router.get('/sample', (req, res) => {
    res.render("admin/login", {title: "home"})
})
router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);
router.get('/home', verifyUser)

export default router;

