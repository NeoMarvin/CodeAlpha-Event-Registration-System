const express = require("express");
const eventController = require("../controllers/eventController");
const protect = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", protect, eventController.createEvent);


module.exports = router;