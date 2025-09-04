import { User } from "../../models/user.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config()
export const verifyUser = async(req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) throw new Error("Token not found");
        const {id, role} = jwt.verify(token, process.env.SECRET_KEY);
        if (role !== "user") throw new Error("Permission denied");
        const user = await User.find({_id: id, role, idDeleted: false});
        if (!user) throw new Error("User not found");
        req.user = user;
        next();
    } catch (err) {
        res.render("user/login", {title: "login", err: "Login failed"})
    }
}
