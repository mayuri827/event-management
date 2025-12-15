const Razorpay = require("razorpay");
const crypto = require("crypto");
const Payment = require("../models/Payment");
const Event = require("../models/Event");

// Razorpay instance
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_API_KEY,
    key_secret: process.env.RAZORPAY_API_SECRET,

})

exports.getAdminBookings = async (req, res) => {
    try {
        const adminId = req.admin._id; // correct

        // Admin चे Events fetch करा
        const events = await Event.find({ createdBy: adminId })

        if (events.length === 0) {
            return res.status(404).json({ message: "No events found for this admin" })
        }

        // Events IDs काढा
        const eventIds = events.map(ev => ev._id);

        // त्या Event IDs ची Payments fetch करा
        const bookings = await Payment.find({ event: { $in: eventIds } })
            .populate("user", "_id name email mobile") // user info
            .populate("event", "title date");     // event info

        res.json({ bookings });

    } catch (err) {
        console.error("Admin bookings error:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.createOrder = async (req, res) => {
    try {
        const { eventId, tickets, userId } = req.body;

        // 1️⃣ Event check
        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: "Event not found ❌" });

        if (!Array.isArray(tickets) || tickets.length === 0) {
            return res.status(400).json({ message: "No tickets selected" });
        }

        // 2️⃣ Validate tickets & calculate totalAmount
        let totalAmount = 0;
        const processedTickets = [];

        for (const t of tickets) {
            const { type, quantity } = t;

            const ticketFromEvent = event.tickets.find(evT => evT.type === type);
            if (!ticketFromEvent)
                return res.status(400).json({ message: `Invalid ticket type: ${type}` });

            if (ticketFromEvent.available < quantity) {
                return res.status(400).json({ message: `Not enough tickets available for ${type}` });
            }

            processedTickets.push({
                type,
                quantity,
                amount: ticketFromEvent.price * quantity,
            });

            totalAmount += ticketFromEvent.price * quantity;
        }

        // 3️⃣ Razorpay order create
        const options = {
            amount: totalAmount * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        };
        const order = await razorpay.orders.create(options);

        // ❌ DB मध्ये काही save नाही अजून

        res.json({ order, tickets: processedTickets, totalAmount });

    } catch (err) {
        console.error("Order error:", err);
        res.status(500).json({ error: err.message });
    }
};


exports.verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            eventId,
            userId,
            tickets,
            totalAmount,
        } = req.body;

        // 1️⃣ Signature verification
        const sign = crypto
            .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (sign !== razorpay_signature) {
            return res.status(400).json({ message: "Invalid payment signature ❌" });
        }

        // 2️⃣ Save payment in DB (फक्त आता save होईल)
        const payment = await Payment.create({
            event: eventId,
            user: userId,
            tickets,
            totalAmount,
            status: "Success",
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
        });

        // 3️⃣ Reduce tickets availability in Event
        for (let i = 0; i < tickets.length; i++) {
            const t = tickets[i];
            await Event.findByIdAndUpdate(
                eventId,
                { $inc: { "tickets.$[elem].available": -t.quantity } },
                { arrayFilters: [{ "elem.type": t.type }] }
            );
        }

        res.status(200).json({
            message: "Payment verified & entry created ✅",
            payment,
        });
    } catch (error) {
        console.error("Verify Payment Error:", error);
        res.status(500).json({ message: "Payment verification failed ❌", error });
    }
};


