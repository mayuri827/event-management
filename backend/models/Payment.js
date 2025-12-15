

const mongoose = require("mongoose");

const customer = require("../models/Customer");
const paymentSchema = new mongoose.Schema(
    {
        event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: "customer", required: true },//customer ch name dil ahe ite miii disel fetch hotana 

        tickets: [
            {
                type: { type: String, required: true },
                quantity: { type: Number, required: true },
                amount: { type: Number, required: true },
            },
        ],

        totalAmount: { type: Number, required: true },

        razorpayOrderId: { type: String },
        razorpayPaymentId: { type: String },
        razorpaySignature: { type: String },

        status: {
            type: String,
            enum: ["Pending", "Success", "Failed"],
            default: "Pending",
        },

    },
    { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema)
