
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path = require("path")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())
app.use(express.json())


app.use("/api/event", require("./routes/event.route"))
app.use("/api/admin", require("./routes/admin.route"))
app.use("/api/customer", require("./routes/customer.route"))
app.use("/api/payment", require("./routes/payment.route"))
app.use((req, res) => {
    res.status(404).json({ message: "Resource Not Found" })
})
app.use((err, req, res, next) => {
    console.log(err)
    res.status(500).json({ message: "SERVER ERROR", error: err.message })
})


mongoose.connect(process.env.MONGO_URL)
mongoose.connection.once("open", () => {
    console.log("MONGO CONNECTED🔗")
    app.listen(process.env.PORT, console.log("SERVER RUNNING 🏃‍♂️"))
})