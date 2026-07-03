const registrationController = require("../controllers/registrationController");
const express = require("express");
const router = express.Router();

router.post("/", registrationController.createRegistration);

module.exports = router