import express from "express"
import { adminLogin, adminLogout} from "../../controllers/admin/authControllers.js"
import { getUsers, updateUser, deleteUser, addUser } from "../../controllers/admin/userManagement.js"
import { verifyAdmin } from "../../middlewares/admin/authMiddleware.js"
const router = express.Router()

router.post('/login', adminLogin)
router.get('/logout', adminLogout)
router.get('/dashboard', verifyAdmin, getUsers)
router.patch('/updateUser/:userId', verifyAdmin, updateUser)
router.patch('/deleteUser/:userId', verifyAdmin, deleteUser)
router.post('/addUser', verifyAdmin, addUser);


export default router;