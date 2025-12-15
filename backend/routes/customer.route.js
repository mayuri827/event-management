const router = require("express").Router()

const customercontroller = require("./../controllers/Customer.controller")



router
    .post("/customer-register", customercontroller.registerCustomer)
    .post("/customer-login", customercontroller.loginCustomer)
    .post("/customer-logout", customercontroller.logoutCustomer)




module.exports = router