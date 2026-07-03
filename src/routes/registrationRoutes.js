const registrationController = require("../controllers/registrationController");
const express = require("express");
const protect = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", registrationController.createRegistration);

router.get("/", protect, registrationController.getAllRegistrations);

router.get("/:id", protect, registrationController.getRegistrationById);

module.exports = router