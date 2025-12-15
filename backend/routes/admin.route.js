const router = require("express").Router()

const admincontroller = require("./../controllers/admin.controller")



router
    .post("/admin-register", admincontroller.AdminRegister)
    .post("/admin-login", admincontroller.AdminLogin)
    .post("/admin-logout", admincontroller.AdminLogout)
    .get("/admin-profile-fetch", admincontroller.GetAdminData)
    .put("/admin-profile-update/:id", admincontroller.AdminupdateProfile)




module.exports = router