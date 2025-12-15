const Customer = require("../models/Customer")
const asyncHandler = require("express-async-handler")
const { checkEmpty } = require("../utils/checkEmpty")
const validator = require("validator")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


exports.registerCustomer = asyncHandler(async (req, res) => {
    const { name, email, password, mobile } = req.body
    const { isError, error } = checkEmpty({ name, email, password, mobile })
    if (isError) {
        return res.status(400).json({ message: "All Fields Required", error })
    }
    if (!validator.isEmail(email)) {
        return res.status(400).json({ message: "Inavlid Email" })
    }
    if (!validator.isStrongPassword(password)) {
        return res.status(400).json({ message: "Provide Strong Password" })
    }
    if (mobile && !validator.isMobilePhone(mobile)) {
        return res.status(400).json({ message: "Provide currect phone no" })
    }
    const isFound = await Customer.findOne({ email, mobile })
    if (isFound) {
        return res.status(400).json({ message: "Email OR Mobile Already registered with us" })
    }
    const hash = await bcrypt.hash(password, 10)
    await Customer.create({ name, email, password: hash, mobile, userId: req.user })
    res.json({ message: "customer register success" })
})

exports.loginCustomer = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const { isError, error } = checkEmpty({ email, password })
    if (isError) {
        return res.status(400).json({ message: "All Fields Required", error })
    }
    try {
        if (!validator.isEmail(email)) {
            return res.status(401).json({ message: "email not found" })
        }
        const result = await Customer.findOne({ email })
        if (!result) {
            return res.status(400).json({ message: "Inavlid Email" })
        }
        const isVerify = await bcrypt.compare(password, result.password)
        if (!isVerify) {
            return res.status(401).json({ message: "Password do not match" })
        }
        const token = jwt.sign({ userId: result._id }, process.env.JWT_KEY, { expiresIn: "15d" })
        res.cookie("customer", token, {
            maxAge: 15 * 24 * 60 * 60 * 1000,
            httpOnly: true
        })
        res.json({
            message: "Credentials Verify Success.",
            result: {
                _id: result._id,
                name: result.name,
                email: result.email,
                mobile: result.mobile,
                // role: result.role,
            }
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal Server Error" })
    }
})

exports.logoutCustomer = (req, res) => {
    res.clearCookie("customer")
    res.json({ message: "customer logout success" })
}