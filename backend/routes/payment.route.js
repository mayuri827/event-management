

// const express = require("express");
// const { createOrder, verifyPayment, getAdminBookings } = require("../controllers/payment.controller");
// const { adminProtected } = require("../middlewares/AdminProtected");

// const router = express.Router();

// // POST /api/payment/order → फक्त login admin
// router.post("/order", createOrder);

// // POST /api/payment/verify → फक्त login admin
// router.post("/verify", verifyPayment);

// // GET /api/payment/bookings → फक्त login admin, त्याच्या event bookings
// router.get("/bookings", adminProtected, getAdminBookings)

// module.exports = router;





const express = require("express");
const { createOrder, verifyPayment, getAdminBookings } = require("../controllers/payment.controller");
const { adminProtected } = require("../middlewares/AdminProtected");

const router = express.Router();

// POST /api/payment/order → फक्त login admin
router.post("/order", createOrder);

// POST /api/payment/verify → फक्त login admin
router.post("/verify", verifyPayment);

// GET /api/payment/bookings → फक्त login admin, त्याच्या event bookings
router.get("/bookings", adminProtected, getAdminBookings)

module.exports = router;






