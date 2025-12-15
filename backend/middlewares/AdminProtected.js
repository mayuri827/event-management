const jwt = require("jsonwebtoken")
const Admin = require("../models/Admin")

exports.adminProtected = async (req, res, next) => {
    try {
        const { admin } = req.cookies;
        if (!admin) return res.status(401).json({ message: "No Cookie Found" })

        // JWT verify
        const decoded = jwt.verify(admin, process.env.JWT_KEY)

        // Admin check
        const adminUser = await Admin.findById(decoded.adminId).select("-password")
        if (!adminUser) return res.status(401).json({ message: "Admin not found" })

        req.admin = adminUser
        next()
    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: "Invalid Token" })
    }
};
