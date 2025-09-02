import mongoose from "mongoose"
import validator from "validator"


const userSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: [true, "First name is required"],
        minLength : [3, "First name should have minimum 3 character"], 
        maxLength: [50, "First name should only have maximum 50 characters"],
        validate(value) {
            if (!validator.isAlpha(value)) throw new Error("First name should only contain alphabets")
        }
    },
    lastName: {
        type: String,
        required: [true, "Last name is required"],
        minLength : [3, "Last name should have minimum 3 character"], 
        maxLength: [50, "Last name should only have maximum 50 characters"],
        validate(value) {
            if (!validator.isAlpha(value)) throw new Error("Last name should only contain alphabets")
        }
    },
    emailId: {
        type: String,
        required: [true, "email is required"],
        unique: [true, "email is already registered"],
        lowercase: true,
        validate(value) {
            if (!validator.isEmail(value)) throw new Error("Enter a valid email id")
        }
    }, 
    phoneNo: {
        type: String,
        required: [true, "Phone number is required"],
        unique: [true, "Phone number is already registered"],
        validate(value) {
            if (!validator.isMobilePhone(value)) throw new Error("Enter a valid phone number")
        }
    },
    password: {
        type: String,
        required: [true, "password is required"],
        validate(value) {
            if (!validator.isStrongPassword(value)) throw new Error("Enter a strong password")
        }
    },
    role: {
        type: String,
        required: true,
        enum: ["user", "admin"]
    },
    isDeleted: {
        type: Boolean,
        required: true,
        default: false
    }

}, {timestamps: true})

export const User =  mongoose.model("User", userSchema)
