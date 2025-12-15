
const mongoose = require("mongoose")

const ticketSchema = new mongoose.Schema({
    type: { type: String, required: true },
    price: {
        type: Number,
        required: true,
    },
    available: {
        type: Number,
        required: true,
        min: 0,
    }
});


const eventSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String },
        category: { type: String },
        image: { type: String },
        date: { type: Date, required: true },
        time: { type: String },
        venue: { type: String },
        city: { type: String },
        tickets: [ticketSchema],
        organizerName: { type: String },
        organizerContact: { type: String },
        status: {
            type: String,
            enum: ["Upcoming", "Completed", "Cancelled"],
            default: "Upcoming",
        },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" } //koni create kela mahnje admin konta ahe tya sathi 
    },
    { timestamps: true }
);


module.exports = mongoose.model("Event", eventSchema)
