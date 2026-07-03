const registrationService = require("../services/registrationService");
const asyncWrapper = require("../utils/asyncWrapper");

const createRegistration = asyncWrapper(async (req, res) => {
    const result = await registrationService.createRegistration(
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Registration successful",
        data: result
    });
})


module.exports = {
    createRegistration
};