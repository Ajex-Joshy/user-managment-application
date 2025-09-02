import jwt from "jsonwebtoken"
import dotenv from "dotenv";
dotenv.config()
import { User } from "../../models/user.js";

export const verifyAdmin = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) throw new Error("Token not found");
        const {id, role} = jwt.verify(token, process.env.SECRET_KEY);
        if (role !== "admin") throw new Error("Permission denied");
        const admin = await User.find({_id: id, role,});
        if (!admin) throw new Error("Admin not found");
        req.admin = admin;
        next();
    } catch (err) {
        res.status(400).json({message: `Error: ${err.message}`})
    }
}