const router = require("express").Router()

const { adminProtected } = require("../middlewares/AdminProtected")
const eventcontroller = require("./../controllers/event.controller")

router
    .post("/add-event", adminProtected, eventcontroller.AddEvent)
    .get("/get-event", eventcontroller.getevent)
    .get("/get-myevents", adminProtected, eventcontroller.GetMyEvents)

    // single event by id
    .get("/event/:id", eventcontroller.getEventById)

    .get("/upcoming-events", eventcontroller.getUpcomingEvents)

    .put("/event-update/:id", eventcontroller.eventupdete)

    .delete("/event-delete/:id", eventcontroller.deleteEvent)


module.exports = router