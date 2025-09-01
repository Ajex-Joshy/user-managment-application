import { User } from "../../models/user.js";
import { validateUpdatedUserData, validateRegisterData } from "../../utils/validation.js";
import bcrypt from "bcrypt";

export const getUsers = async(req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10
        let skip = (page - 1) * limit;
        const totalUsers = User.countDocuments();
        const totalPages = Math.ceil(totalUser / limit)
        const data = await User.find({isDeleted: false}).skip(skip).limit(limit).sort({createdAt: -1})
        res.json(page, limit, totalUsers, totalPages, data,);
    } catch (err) {
        res.status(400).json({message: `Error: ${err.message}`})
    }
    
}

export const updateUser = async(req, res) => {
    try {
        const {firstName, lastName} = req.body;
        validateUpdatedUserData(req);
        const id = req.params.userId
        const updated = await User.findOneAndUpdate({_id: id, isDeleted: false}, {firstName, lastName,});
        if (!updated) throw new Error("user not updated");
        res.json({message: "User data updated successfully"})
    } catch (err) {
        res.status(400).json({message: `Error: ${err.message}`})
    }

}

export const deleteUser = async(req, res) => {
    try {
        const id = req.params.userId
        const updated = await User.findOneAndUpdate({_id: id}, {isDeleted: true});
        if (!updated) throw new Error("user not updated");
        res.json({message: "User deleted successfully"})
    } catch (err) {
        res.status(400).json({message: `Error: ${err.message}`})
    }

}

export const addUser = async(req, res) => {
    try {
        validateRegisterData(req);
        const {firstName, lastName, emailId, phoneNo, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({firstName, lastName, emailId, phoneNo, password: hashedPassword, role: "user", isDeleted: false})
        await user.save()
        res.json({message: "user added successfully"})
    } catch (err) {
        res.status(400).json({message: `Error: ${err.message}`})
    }
}