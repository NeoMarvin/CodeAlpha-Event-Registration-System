const express = require("express");
const eventController = require("../controllers/eventController");
const protect = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", protect, eventController.createEvent);

router.get("/", eventController.getAllEvents);

router.get("/:id", eventController.getEventById);

router.patch("/:id", protect, eventController.updateEvent);


module.exports = router;