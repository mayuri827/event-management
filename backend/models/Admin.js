const mongoose = require("mongoose")

const adminSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: Number, required: true },
    password: { type: String, required: true },
    image: { type: String, default: null },
    createdBy: { type: String, default: "admin" }, //pretek admin chi vegli id bannte
}, { timestamps: true })

module.exports = mongoose.model("admin", adminSchema)