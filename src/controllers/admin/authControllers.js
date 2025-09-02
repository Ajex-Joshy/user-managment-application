import validator from "validator"
import { User } from "../../models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

export const adminLogin = async (req, res) => {
     try {
        const {emailId, password} = req.body;
        if (!emailId || !password) throw new Error("All fields are required")
        if (!validator.isEmail(emailId)) throw new Error("Enter a valid email id");
        const admin = await User.findOne({emailId, role: "admin"});
        if (!admin) throw new Error("Invalid credentials");
        const isValidPassword = await bcrypt.compare(password, admin.password);
        if (!isValidPassword) throw new Error("Invalid credentials");
        const token = jwt.sign({id: admin._id, role: admin.role}, process.env.SECRET_KEY);
        res.cookie('token', token);
        res.redirect("/admin/dashboard")
        
    } catch (err) {
        res.render("admin/login", {err: `${err.message}`})
    }
}

export const adminLogout = async(req, res) => {
    try {
        res.cookie('token', null, {expires: new Date(0)})
        res.render("admin/login")
    } catch (err) {
        res.status(400).json({message: `Error: ${err.message}`})
    }
}

