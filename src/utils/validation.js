import validator from "validator"

export const validateRegisterData = (req) => {
    const {firstName, lastName, emailId, phoneNo, password, confirmPassword} = req.body;
    if (!firstName || !lastName || !emailId || !phoneNo || !password || !confirmPassword) throw new Error("Fields cannot be empty");
    if (firstName.length < 3 || firstName.length > 50) throw new Error("First name should only contain 3 - 50 characters");
    if (lastName.length < 3 || lastName.length > 50) throw new Error("Last name should only contain 3 - 50 characters")
    if (!validator.isEmail(emailId)) throw new Error("Enter a valid email address");
    if (!validator.isMobilePhone(phoneNo)) throw new Error("Enter a valid phone Number");
    if (!validator.isStrongPassword(password)) throw new Error("Enter a strong password");
    if (password !== confirmPassword) throw new Error("Password not matched");
}

export const validateUpdatedUserData = (req) => {
    const {firstName, lastName} = req.body;
    if (!firstName || !lastName ) throw new Error("Fields cannot be empty");
    if (firstName.length < 3 || firstName.length > 50) throw new Error("First name should only contain 3 - 50 characters");
    if (lastName.length < 3 || lastName.length > 50) throw new Error("Last name should only contain 3 - 50 characters");
}

