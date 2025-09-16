import { User } from "../../models/user.js";
import {
  validateUpdatedUserData,
  validateRegisterData,
} from "../../utils/validation.js";
import bcrypt from "bcrypt";

export const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const lim = parseInt(req.query.limit) || 10;
    const limit = lim <= 20 ? lim : 20;
    const search = req.query.search || "";
    let skip = (page - 1) * limit;

    let query = {
      isDeleted: false,
      role: "user",
      $or: [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
      ],
    };

    const totalUsers = await User.countDocuments(query);
    const totalPages = Math.ceil(totalUsers / limit);
    const data = await User.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .select("-password");
    res.render("admin/dashboard", {
      users: data,
      totalPages,
      page,
      search,
      limit,
    });
  } catch (err) {
    res.status(400).json({ message: `Error: ${err.message}` });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { firstName, lastName } = req.body;
    validateUpdatedUserData(req);
    const id = req.params.userId;
    if (!id) throw new Error("user not found");
    const updated = await User.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { firstName, lastName }
    );
    if (!updated) throw new Error("user not updated");
    res.json({ success: true, message: "User data updated successfully" });
  } catch (err) {
    res.status(400).json({ message: `Error: ${err.message}` });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.userId;
    if (!id) throw new Error("user not found");
    const updated = await User.findOneAndUpdate(
      { _id: id },
      { isDeleted: true }
    );
    if (!updated) throw new Error("user not updated");
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: `Error: ${err.message}` });
  }
};

export const addUser = async (req, res) => {
  try {
    validateRegisterData(req);
    const { firstName, lastName, emailId, phoneNo, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      firstName,
      lastName,
      emailId,
      phoneNo,
      password: hashedPassword,
      role: "user",
      isDeleted: false,
    });
    await user.save();
    res.json({ success: true, message: "User added successfully" });
  } catch (err) {
    res.status(400).json({ message: `Error: ${err.message}` });
  }
};

export const findUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!userId) throw new Error("User ID is required");

    const user = await User.findOne({ _id: userId, isDeleted: false });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
