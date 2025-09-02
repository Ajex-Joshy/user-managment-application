import express from "express";
import { register, login, logout } from "../../controllers/user/authControllers.js";
import { verifyUser } from "../../middlewares/user/authMiddlewares.js";
import jwt from "jsonwebtoken";

const router = express.Router();
router.get("/login", (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    if (req.cookies.token) {
        try {
            jwt.verify(req.cookies.token, process.env.SECRET_KEY);
            return res.redirect("/user/home");
        } catch (err) {res.clearCookie("token");}
    }
    return res.render("user/login", { title: "Login"});
});

router.get('/register', (req, res) => {
    res.render("user/register", {title: "register"})
})

router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);
router.get('/home', verifyUser, (req, res) => res.render("user/home"))

export default router;

