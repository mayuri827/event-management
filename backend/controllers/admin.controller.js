const asyncHandler = require("express-async-handler")
const Admin = require("../models/Admin")
const { checkEmpty } = require("../utils/checkEmpty")
const validator = require("validator")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { upload } = require("../utils/upload")
const cloudinary = require("../utils/cloudinary.config")





exports.AdminRegister = asyncHandler(async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: "File upload error", error: err.message })
        }

        const { name, email, password, mobile } = req.body

        // Validation
        const { isError, error } = checkEmpty({ name, email, password, mobile })
        if (isError) {
            return res.status(400).json({ message: "All Fields Required", error })
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Invalid Email" })
        }
        if (!validator.isStrongPassword(password)) {
            return res.status(400).json({ message: "Provide Strong Password" })
        }
        if (mobile && !validator.isMobilePhone(mobile)) {
            return res.status(400).json({ message: "Provide Correct Mobile No" })
        }

        // Duplicate check
        const isFound = await Admin.findOne({ email })
        if (isFound) {
            return res.status(400).json({ message: "Email Already Registered With Us" })
        }
        const isMobileFound = await Admin.findOne({ mobile })
        if (isMobileFound) {
            return res.status(400).json({ message: "Mobile No Already Registered With Us" })
        }

        // Password hash
        const hash = await bcrypt.hash(password, 10)

        // Image path
        let photo = null
        if (req.file) {
            const { secure_url } = await cloudinary.uploader.upload(req.file.path)
            photo = secure_url
        }

        // Create Admin
        const admin = await Admin.create({
            name,
            email,
            password: hash,
            mobile,
            role: "admin",   // default role
            image: photo  // DB मध्ये photo save होईल
        });

        res.status(201).json({ message: "Admin Registered Successfully ✅", admin })
    });
})


exports.AdminLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;


    const { isError, error } = checkEmpty({ email, password })
    if (isError) return res.status(400).json({ message: "All Fields Required", error })


    if (!validator.isEmail(email)) return res.status(400).json({ message: "Invalid Email" })

    // Find admin by email
    const admin = await Admin.findOne({ email })
    if (!admin) return res.status(400).json({ message: "Admin not found" })

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Password does not match" })


    const token = jwt.sign({ adminId: admin._id }, process.env.JWT_KEY, { expiresIn: "15d" })

    res.cookie("admin", token, {
        maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days
        httpOnly: true,                   // JS cannot access
        secure: false,                    // localhost
        sameSite: "lax"                   // cross-site requests allowed
    });

    res.json({
        message: "Admin Login Successful 🎉",
        result: {
            _id: admin._id,
            name: admin.name,
            email: admin.email,
            mobile: admin.mobile,
            role: admin.role
        }
    });
})

exports.AdminLogout = asyncHandler(async (req, res) => {
    res.clearCookie('admin')
    res.json({ messgae: "Admin LogOut Successfuly ✅" })
})



exports.GetAdminData = asyncHandler(async (req, res) => {
    if (!req.cookies?.admin) return res.status(401).json({ message: "Not authorized" })

    const decoded = jwt.verify(req.cookies.admin, process.env.JWT_KEY)
    const result = await Admin.findById(decoded.adminId).select("-password")

    res.json({ message: "Admin Data fetch successfully", result })
})


exports.AdminupdateProfile = asyncHandler(async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: "Image Upload Failed", error: err });
        }

        try {
            const { id } = req.params; //url madhun id gheto

            const body = req.body
            const updateData = {} //updete krynasathi object ready krt

            //fkt dilelya filed updetet hoil
            if (body.name) updateData.name = body.name
            if (body.email) updateData.email = body.email
            if (body.mobile) updateData.mobile = body.mobile

            if (req.file) {
                const { secure_url } = await cloudinary.uploader.upload(req.file.path)
                updateData.image = secure_url
            }


            if (Object.keys(updateData).length === 0) {
                return res.status(400).json({ message: "No fields to update" })
            }

            const result = await Admin.findByIdAndUpdate(id, updateData, { new: true })

            if (!result) {
                return res.status(404).json({ message: "Admin not found" })
            }

            res.json({ message: "Admin updated successfully ✅", result })

        } catch (error) {
            console.error(error)
            res.status(500).json({ message: "Update Failed", error: error.message })
        }
    })
})


