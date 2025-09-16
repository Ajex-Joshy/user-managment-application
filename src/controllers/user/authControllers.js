import { validateRegisterData } from "../../utils/validation.js";
import jwt from "jsonwebtoken"
import { User } from "../../models/user.js";
import bcrypt from "bcrypt"
import validator from "validator"
import dotenv from "dotenv"
dotenv.config()

export const register = async (req, res) => {
    try {
        validateRegisterData(req);
        const {firstName, lastName, emailId, phoneNo, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user =new User({firstName, lastName, emailId, phoneNo, password: hashedPassword, role: "user", isDeleted: false})
        await user.save()
        res.render("user/login", {  title: "Login", err: `Registered successfully`})
   } catch (err) {
        res.render("user/register", {  title: "Register User", err: `Error: ${err.message}`})
   }
}

export const login = async(req, res) => {
    try {
        const { emailId, password} = req.body;
        if (!emailId || !password ) throw new Error("All fields are required")
        if (!validator.isEmail(emailId)) throw new Error("Enter a valid email address");
        const user = await User.findOne({emailId, isDeleted: false});
        if (!user) throw new Error("Invalid credentials");
        if (user.role !== "user" && user.role !== "admin") throw new Error("Permission denied")
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) throw new Error("Invalid credentials");
        const token = jwt.sign({id: user._id, role: user.role}, process.env.SECRET_KEY)
        res.cookie('token', token)
        res.redirect("/user/home")
    } catch (err) {
        res.render("user/login", {  title: "Login", err: `Error: ${err.message}`})
    }
}

export const logout = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "strict",
        path: "/"
    });
    return res.redirect("/user/login");
};