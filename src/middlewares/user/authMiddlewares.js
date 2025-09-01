import { User } from "../../models/user.js";
import dotenv from "dotenv";
dotenv.config()
export const verifyUser = async(req, res) => {
    const token = req.cookies.token;
    if (!token) throw new Error("Token not found");
    const {id, role} = jwt.verify(token, process.env.SECRET_KEY);
    if (role !== "user") throw new Error("Permission denied");
    const user = await User.find({_id: id, role,});
    if (!user) throw new Error("User not found");
    req.user = user;
    next();
}