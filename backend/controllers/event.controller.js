const asyncHandler = require("express-async-handler")
const { upload } = require("../utils/upload")
const { checkEmpty } = require("../utils/checkEmpty")
const Event = require("../models/Event")
const cloudinary = require("../utils/cloudinary.config")


exports.AddEvent = asyncHandler(async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: "Multer error", error: err.message })
        }

        try {
            const {
                title,
                description,
                category,
                date,
                time,
                venue,
                city,
                organizerName,
                organizerContact,
                tickets
            } = req.body

            const { isError, error } = checkEmpty({ title, description, category, date, time, venue, city })
            if (isError) {
                return res.status(400).json({ message: "All fields are required", error })
            }

            // Image upload (Cloudinary)
            let image
            if (req.file) {
                const { secure_url } = await cloudinary.uploader.upload(req.file.path)
                image = secure_url
            }

            // Tickets 
            let parsedTickets = []
            if (tickets) {
                try {
                    parsedTickets = JSON.parse(tickets)
                } catch (e) {
                    return res.status(400).json({ message: "Invalid tickets format. Must be valid JSON array" })
                }
            }

            const event = await Event.create({
                title,
                description,
                category,
                date,
                time,
                venue,
                city,
                image,
                organizerName,
                organizerContact,
                tickets: parsedTickets,
                createdBy: req.admin._id
            })

            res.status(201).json({ message: "Event added successfully", event })

        } catch (error) {
            console.error("Internal error:", error)
            res.status(500).json({ message: "Server error", error: error.message })
        }
    })
})


exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
        if (!event) {
            return res.status(404).json({ message: "Event not found" })
        }
        res.json(event)
    } catch (error) {
        res.status(500).json({ message: "Error fetching event" })
    }
}


exports.getevent = asyncHandler(async (req, res) => {
    const result = await Event.find()
    res.json({ message: "event Data fetch successfully", result })
})


exports.getUpcomingEvents = asyncHandler(async (req, res) => {
    const today = new Date()

    const events = await Event.find({ date: { $gte: today } })
        .sort({ date: 1 }) // date ascending
        .limit(6)

    res.status(200).json(events)
})



exports.GetMyEvents = asyncHandler(async (req, res) => {
    console.log("Admin ID:", req.admin._id) // admin id check krt ahe ite
    const events = await Event.find({ createdBy: req.admin._id })
    console.log("Events Found:", events)
    res.json({ message: "My events fetched successfully", events })
})


exports.eventupdete = asyncHandler(async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: "Image Upload Failed", error: err })
        }

        const { id } = req.params
        const {
            title,
            description,
            category,
            date,
            time,
            venue,
            city,
            organizerName,
            organizerContact,
            tickets
        } = req.body

        console.log(req.file, "req.file")

        try {
            // 🛑 Date validation
            let parsedDate
            if (date) {
                parsedDate = new Date(date)
                if (isNaN(parsedDate)) {
                    return res.status(400).json({ message: "Invalid date format. Use YYYY-MM-DD" })
                }
            }


            let photo
            if (req.file) {
                const uploadResult = await cloudinary.uploader.upload(req.file.path)
                photo = uploadResult.secure_url
            }


            const updateData = {
                title,
                description,
                category,
                date: parsedDate || undefined,
                time,
                venue,
                city,
                organizerName,
                organizerContact,
                tickets: typeof tickets === "string" ? JSON.parse(tickets) : tickets
            }

            if (photo) updateData.image = photo // image फक्त upload केल्यास बदलेल

            const result = await Event.findByIdAndUpdate(id, updateData, { new: true })

            if (!result) {
                return res.status(404).json({ message: "Event not found ❌" })
            }

            res.json({ message: "Event Updated Successfully ✅", result })
        } catch (error) {
            console.log(error)
            res.status(500).json({ message: "Update Failed", error })
        }
    })
})



exports.deleteEvent = asyncHandler(async (req, res) => {
    const { id } = req.params

    const event = await Event.findById(id)
    if (!event) return res.status(404).json({ message: "Event not found ❌" })

    await Event.findByIdAndDelete(id)
    res.json({ message: "Event deleted successfully ✅" })
})


