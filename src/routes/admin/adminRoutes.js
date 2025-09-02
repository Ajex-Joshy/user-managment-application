import express from "express"
import { adminLogin, adminLogout} from "../../controllers/admin/authControllers.js"
import { getUsers, updateUser, deleteUser, addUser, findUser } from "../../controllers/admin/userManagement.js"
import { verifyAdmin } from "../../middlewares/admin/authMiddleware.js"
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
dotenv.config()
const router = express.Router()

router.get("/login", (req, res) => {
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate"); // prevent caching
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    if (req.cookies.token) {
        try {
            jwt.verify(req.cookies.token, process.env.SECRET_KEY)
            return res.redirect("/admin/dashboard")
        } catch (err) {
            res.clearCookie("token")
        }
    } else return res.render("admin/login")
})


router.post('/login', adminLogin)
router.get('/logout', adminLogout)
router.get('/dashboard', verifyAdmin, getUsers)
router.patch('/updateUser/:userId', verifyAdmin, updateUser)
router.patch('/deleteUser/:userId', verifyAdmin, deleteUser)
router.post('/addUser', verifyAdmin, addUser);
router.get('/findUser/:userId', verifyAdmin, findUser)


export default router;